import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { ContentService } from '../../../services/contents/content';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit, OnDestroy {
  private contentService = inject(ContentService);
  private dataSubscription?: Subscription;
  public aboutData: any = null;

  public isImageModalOpen = false;

  ngOnInit(): void {
    this.dataSubscription = this.contentService.isDataReady$.subscribe((isReady) => {
      if (isReady) {
        this.aboutData = this.contentService.getSection('AboutMe');
      }
    });
  }

  ngOnDestroy(): void {
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }
  }

  public onImageClick(): void {
    this.isImageModalOpen = true;
  }

  public closeImageModal(): void {
    this.isImageModalOpen = false;
  }

  // Closes open modal frames instantly if backdrop masks are clicked
  public onModalBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('image-modal-overlay')) {
      this.closeImageModal();
    }
  }
}

