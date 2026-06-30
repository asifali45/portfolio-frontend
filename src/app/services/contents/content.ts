import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, BehaviorSubject } from 'rxjs'; // <-- Added BehaviorSubject

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private http = inject(HttpClient);
  private contentData: any = null;

  // 1. Create a data status broadcast station (defaults to false)
  public isDataReady$ = new BehaviorSubject<boolean>(false);

  public async loadContent(): Promise<void> {
    try {
      this.contentData = await firstValueFrom(
        this.http.get('assets/data/content.json')
      );
      
      // 2. Broadcast to the entire app that data is loaded completely!
      this.isDataReady$.next(true);
    } catch (error) {
      console.error('Failed to load portfolio content data source:', error);
    }
  }

  public getSection(sectionKey: string): any {
    return this.contentData ? this.contentData[sectionKey] : null;
  }
}