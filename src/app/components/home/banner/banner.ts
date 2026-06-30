import { Component, ElementRef, ViewChild, AfterViewInit, OnInit, OnDestroy, inject } from '@angular/core';
import { ContentService } from '../../../services/contents/content';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [],
  templateUrl: './banner.html',
  styleUrl: './banner.css',
})
export class BannerComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('bannerVideo') videoElement!: ElementRef<HTMLVideoElement>;

  private contentService = inject(ContentService);
  private dataSubscription?: Subscription;
  public bannerData: any = null;

  ngOnInit(): void {
    this.dataSubscription = this.contentService.isDataReady$.subscribe((isReady) => {
      if (isReady) {
        this.bannerData = this.contentService.getSection('Banner');
      }
    });
  }

  ngAfterViewInit() {
    const video = this.videoElement?.nativeElement;
    if (video) {
      // Programmatically set properties to satisfy browser security policies
      video.muted = true;
      video.volume = 0;
      video.playsInline = true;
      
      // Attempt play operation
      video.play().catch(error => {
        console.warn('Autoplay failed, retrying on user interaction or DOM click.', error);
      });
    }
  }

  ngOnDestroy(): void {
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }
  }
}

