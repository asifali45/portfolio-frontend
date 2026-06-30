// import { Component, inject, OnInit, NgZone } from '@angular/core';
// import { NgxParticlesModule } from '@tsparticles/angular';
// import { NgParticlesService } from '@tsparticles/angular'; // 1. Add this core engine service import
// import { ParticlesService } from './services/particles/particles'; // 2. Pull in your service
// import { loadSlim } from '@tsparticles/slim'; // 2. Direct import the slim graphics layer
// import { HeaderComponent } from './components/general/header/header';
// import { FooterComponent } from './components/general/footer/footer';
// import { BannerComponent } from './components/home/banner/banner';
// import { ProjectsComponent } from './components/home/projects/projects';
// import { Contact } from "./components/home/contact/contact";
// import { LoaderComponent } from './components/general/loader/loader';
// import { About } from './components/home/about/about';
// import { Myprojects } from './components/home/myprojects/myprojects';
// import { ContentService } from './services/contents/content';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   // Import all our new feature sections here so the shell can read their tags
//   imports: [NgxParticlesModule,
//     HeaderComponent,
//     BannerComponent,
//     ProjectsComponent,
//     FooterComponent,
//     Contact,
//     LoaderComponent,
//     About,Myprojects],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App implements OnInit {
//   public particlesService = inject(ParticlesService); // Expose configurations to the template/ 
//   private ngParticlesService = inject(NgParticlesService); // 3. Inject the core runner service
//   private contentService = inject(ContentService);
//   private ngZone = inject(NgZone);
//   public showLoader = true;

//   // Visual flag to handle visibility state changes safely
//   public appContentVisible = false;
//   ngOnInit(): void {
//     // 4. Fire up the canvas engine directly during initialization
//     this.ngParticlesService.init(async (engine) => {
//       await loadSlim(engine);
//     });

//     this.initializePortfolioData();
//   }

//   private async initializePortfolioData(): Promise<void> {
//     try {
//       // 3. Await the complete streaming download of the portfolio JSON data
//       await this.contentService.loadContent();
//       console.log('Central JSON Content Store fully loaded into runtime memory.');
//     } catch (error) {
//       console.error('Error during data store initialization:', error);
//     }

//     // Note: The dismissal flow remains bound to onSplashAnimationCompleted, 
//     // which your loader component triggers via its (animationCompleted) event emitter.
//   }


//   onSplashAnimationCompleted(): void {
//     this.appContentVisible = true;

//     // Give the layout an extra split second to smoothly fade in, then completely remove loader component
//     setTimeout(() => {
//       this.showLoader = false;
//       console.log('App initialization finalized. Main view active.');
//     }, 200);
//   }
// }



import { Component, inject, OnInit, NgZone } from '@angular/core';
import { NgxParticlesModule } from '@tsparticles/angular';
import { NgParticlesService } from '@tsparticles/angular';
import { ParticlesService } from './services/particles/particles';
import { loadSlim } from '@tsparticles/slim';
import { HeaderComponent } from './components/general/header/header';
import { FooterComponent } from './components/general/footer/footer';
import { BannerComponent } from './components/home/banner/banner';
import { Contact } from "./components/home/contact/contact";
import { LoaderComponent } from './components/general/loader/loader';
import { About } from './components/home/about/about';
import { Myprojects } from './components/home/myprojects/myprojects';
import { ContentService } from './services/contents/content';
import { CredentialsComponent } from './components/home/credentials/credentials';
import { AchievementsComponent } from './components/home/achievements/achievements';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NgxParticlesModule,
    HeaderComponent,
    BannerComponent,
    FooterComponent,
    Contact,
    LoaderComponent,
    About,
    Myprojects,
    CredentialsComponent,
    AchievementsComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  public particlesService = inject(ParticlesService);
  private ngParticlesService = inject(NgParticlesService);
  private contentService = inject(ContentService);
  private ngZone = inject(NgZone);

  public showLoader = true;
  public appContentVisible = false;

  // Track synchronization readiness state parameters
  private isDataLoaded = false;
  private isSplashAnimationDone = false;

  ngOnInit(): void {
    // 1. Initialize canvas nodes engine layout layer
    this.ngParticlesService.init(async (engine) => {
      await loadSlim(engine);
    });

    // 2. Fetch runtime database content immediately at app birth
    this.initializePortfolioData();
  }

  private async initializePortfolioData(): Promise<void> {
    try {
      await this.contentService.loadContent();
      console.log('Central JSON Content Store fully loaded into runtime memory.');

      this.isDataLoaded = true;
      this.checkAppReadinessGate(); // Check if we can safely drop the splash wall yet
    } catch (error) {
      console.error('Error during data store initialization:', error);
      // Fallback gate trip to prevent freezing the layout completely on error
      this.isDataLoaded = true;
      this.checkAppReadinessGate();
    }
  }

  // 3. Triggered by your loader child component (animationCompleted) emitter event
  onSplashAnimationCompleted(): void {
    this.isSplashAnimationDone = true;
    this.checkAppReadinessGate();
  }

  /**
   * The Master Synchronization Gate: 
   * Guarantees the loader vanishes ONLY when both the timer finishes AND data is safe in memory!
   */
  private checkAppReadinessGate(): void {
    if (this.isDataLoaded && this.isSplashAnimationDone) {
      this.ngZone.run(() => {
        this.appContentVisible = true;

        setTimeout(() => {
          this.showLoader = false;
          console.log('App initialization finalized. Main view active with complete data.');
        }, 200);
      });
    } else {
      console.log(`Synchronization Waiting... Data Loaded: ${this.isDataLoaded} | Timer Finished: ${this.isSplashAnimationDone}`);
    }
  }
}