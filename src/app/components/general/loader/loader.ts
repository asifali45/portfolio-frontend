import { Component, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-loader',
  standalone: true,
  templateUrl: './loader.html',
  styleUrl: './loader.css'
})
export class LoaderComponent implements OnInit, OnDestroy {
  // Emits an action up to the parent shell exactly when our loader finishes its job
  @Output() animationCompleted = new EventEmitter<void>();

  // Tracks the fade-out styling class
  public isHidden = false;

  private minimumLoadingTime = 1000; // Matches your reference loading timeline limit
  private splashTimeout?: any;

  ngOnInit(): void {
    this.startSplashTimer();
  }

  ngOnDestroy(): void {
    if (this.splashTimeout) {
      clearTimeout(this.splashTimeout);
    }
  }

  private startSplashTimer(): void {
    this.splashTimeout = setTimeout(() => {
      this.checkIfReadyToHide();
    }, this.minimumLoadingTime);
  }

  private checkIfReadyToHide(): void {
    // Guarantees all native media frames and image elements have compiled before dismissal
    if (document.readyState === 'complete') {
      this.hideSplashScreen();
    } else {
      window.addEventListener('load', () => {
        this.hideSplashScreen();
      }, { once: true });

      // Fallback emergency exit timer parameter
      setTimeout(() => {
        this.hideSplashScreen();
      }, 2000);
    }
  }

  private hideSplashScreen(): void {
    if (this.isHidden) return;

    this.isHidden = true; // Changes state to trigger your CSS fade-out opacity transition

    // Emit event after the fade transition ends (800ms)
    setTimeout(() => {
      this.animationCompleted.emit();
    }, 500);
  }
}