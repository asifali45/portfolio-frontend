import { Component ,inject, OnInit,NgZone } from '@angular/core';
import { NgxParticlesModule } from '@tsparticles/angular';
import { NgParticlesService } from '@tsparticles/angular'; // 1. Add this core engine service import
import { ParticlesService } from './services/particles/particles'; // 2. Pull in your service
import { loadSlim } from '@tsparticles/slim'; // 2. Direct import the slim graphics layer
import { HeaderComponent } from './components/general/header/header';
import { FooterComponent } from './components/general/footer/footer';
import { BannerComponent } from './components/home/banner/banner';
import { ProjectsComponent } from './components/home/projects/projects';
import { Contact } from "./components/home/contact/contact";
import { LoaderComponent } from './components/general/loader/loader';

@Component({
  selector: 'app-root',
  standalone: true,
  // Import all our new feature sections here so the shell can read their tags
  imports: [NgxParticlesModule, HeaderComponent, BannerComponent, ProjectsComponent, FooterComponent, Contact,LoaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  public particlesService = inject(ParticlesService); // Expose configurations to the template/ 
  private ngParticlesService = inject(NgParticlesService); // 3. Inject the core runner service
  private ngZone = inject(NgZone);
 public isLoading = true;
  ngOnInit(): void {
    // 4. Fire up the canvas engine directly during initialization
    this.ngParticlesService.init(async (engine) => {
      await loadSlim(engine);
    });
    // 3. Force the timer block to execute directly inside Angular's change detection ring
    setTimeout(() => {
      this.ngZone.run(() => {
        debugger;
        this.isLoading = false;
        console.log('Loader successfully dismissed. Main view visible.');
      });
    }, 1500);
  }
}