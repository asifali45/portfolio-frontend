import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-banner',
  imports: [],
  templateUrl: './banner.html',
  styleUrl: './banner.css',
})
export class BannerComponent implements AfterViewInit {
  @ViewChild('bannerVideo') videoElement!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    const video = this.videoElement?.nativeElement;
    if (video) {
      // Programmatically set properties to satisfy browser security policies
      video.muted = true;
      video.playsInline = true;
      
      // Attempt play operation
      video.play().catch(error => {
        console.warn('Autoplay failed, retrying on user interaction or DOM click.', error);
      });
    }
  }
}
