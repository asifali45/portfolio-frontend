import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { ContentService } from '../../../services/contents/content';
import { Subscription } from 'rxjs';

interface SkillItem {
  name: string;
  level: number;
}

interface SkillCategory {
  category: string;
  items: SkillItem[];
}

interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  details: string;
}

@Component({
  selector: 'app-credentials',
  standalone: true,
  imports: [],
  templateUrl: './credentials.html',
  styleUrl: './credentials.css',
})
export class CredentialsComponent implements OnInit, OnDestroy {
  private contentService = inject(ContentService);
  private dataSubscription?: Subscription;

  public skillCategories: SkillCategory[] = [];
  public educationList: EducationItem[] = [];

  public activeTab: 'skills' | 'education' = 'skills';

  ngOnInit(): void {
    this.dataSubscription = this.contentService.isDataReady$.subscribe((isReady) => {
      if (isReady) {
        this.skillCategories = this.contentService.getSection('Skills') || [];
        this.educationList = this.contentService.getSection('Education') || [];
      }
    });
  }

  public setActiveTab(tab: 'skills' | 'education'): void {
    this.activeTab = tab;
  }

  ngOnDestroy(): void {
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }
  }
}
