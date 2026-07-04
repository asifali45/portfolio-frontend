import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { ContentService } from '../../../services/contents/content';
import { Subscription } from 'rxjs'; // <-- Added for clean memory handling

interface Project {
  title: string;
  description: string;
  technologies: string[];
  images: string[];
  activeImgIndex: number;
  gitUrl?: string;
}

@Component({
  selector: 'app-myprojects',
  standalone: true,
  imports: [],
  templateUrl: './myprojects.html',
  styleUrl: './myprojects.css',
})
export class Myprojects implements OnInit, OnDestroy {
  private contentService = inject(ContentService);
  private dataSubscription?: Subscription; // Tracks our listener connection
  
  public projects: Project[] = [];

  ngOnInit(): void {
    // Listen for the exact moment the background JSON loading finishes
    this.dataSubscription = this.contentService.isDataReady$.subscribe((isReady) => {
      if (isReady) {
        this.projects = this.contentService.getSection('Projects') || [];
        console.log('Myprojects received data broadcast successfully:', this.projects);
      }
    });
  }

  // Good memory practice: shut down listener when user leaves page
  ngOnDestroy(): void {
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }
  }

  public scrollToImage(element: HTMLElement, index: number, project: Project): void {
    project.activeImgIndex = index;
    const slideWidth = element.clientWidth;
    element.scrollTo({ left: index * slideWidth, behavior: 'smooth' });
  }

  public onScroll(element: HTMLElement, project: Project): void {
    const scrollLeft = element.scrollLeft;
    const slideWidth = element.clientWidth;
    const currentIndex = Math.round(scrollLeft / slideWidth);
    
    if (project.activeImgIndex !== currentIndex) {
      project.activeImgIndex = currentIndex;
    }
  }
}