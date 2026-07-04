import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { ContentService } from '../../../services/contents/content';
import { Subscription } from 'rxjs';

interface AchievementItem {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  image?: string | string[];
  description: string;
}

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [],
  templateUrl: './achievements.html',
  styleUrl: './achievements.css',
})
export class AchievementsComponent implements OnInit, OnDestroy {
  private contentService = inject(ContentService);
  private dataSubscription?: Subscription;
  public achievementsList: AchievementItem[] = [];

  public isImageModalOpen = false;
  public modalImage = '';
  public activeImages: string[] = [];
  public currentImageIndex = 0;

  ngOnInit(): void {
    this.dataSubscription = this.contentService.isDataReady$.subscribe((isReady) => {
      if (isReady) {
        this.achievementsList = this.contentService.getSection('Achievements') || [];
      }
    });
  }

  public onImageClick(image: string | string[]): void {
    if (image) {
      this.activeImages = Array.isArray(image) ? image : [image];
      this.currentImageIndex = 0;
      this.modalImage = this.activeImages[this.currentImageIndex];
      this.isImageModalOpen = true;
    }
  }

  public nextImage(event: MouseEvent): void {
    event.stopPropagation();
    if (this.activeImages.length > 1) {
      this.currentImageIndex = (this.currentImageIndex + 1) % this.activeImages.length;
      this.modalImage = this.activeImages[this.currentImageIndex];
    }
  }

  public prevImage(event: MouseEvent): void {
    event.stopPropagation();
    if (this.activeImages.length > 1) {
      this.currentImageIndex = (this.currentImageIndex - 1 + this.activeImages.length) % this.activeImages.length;
      this.modalImage = this.activeImages[this.currentImageIndex];
    }
  }

  public setImageIndex(index: number, event: MouseEvent): void {
    event.stopPropagation();
    if (index >= 0 && index < this.activeImages.length) {
      this.currentImageIndex = index;
      this.modalImage = this.activeImages[this.currentImageIndex];
    }
  }

  public closeImageModal(): void {
    this.isImageModalOpen = false;
    this.modalImage = '';
    this.activeImages = [];
    this.currentImageIndex = 0;
  }

  public onModalBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('image-modal-overlay')) {
      this.closeImageModal();
    }
  }

  ngOnDestroy(): void {
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }
  }
}
