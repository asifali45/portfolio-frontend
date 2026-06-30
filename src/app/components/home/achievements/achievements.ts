import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { ContentService } from '../../../services/contents/content';
import { Subscription } from 'rxjs';

interface AchievementItem {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  image?: string;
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

  ngOnInit(): void {
    this.dataSubscription = this.contentService.isDataReady$.subscribe((isReady) => {
      if (isReady) {
        this.achievementsList = this.contentService.getSection('Achievements') || [];
      }
    });
  }

  public onImageClick(imagePath: string): void {
    if (imagePath) {
      this.modalImage = imagePath;
      this.isImageModalOpen = true;
    }
  }

  public closeImageModal(): void {
    this.isImageModalOpen = false;
    this.modalImage = '';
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
