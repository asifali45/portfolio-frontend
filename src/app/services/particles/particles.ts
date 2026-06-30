import { Injectable } from '@angular/core';
import { loadSlim } from "@tsparticles/slim";
import { Engine } from "@tsparticles/engine";

@Injectable({
  providedIn: 'root'
})
export class ParticlesService {

  // The official design parameters configuration blueprint
  public readonly options = {
    background: {
      color: {
        value: "transparent" // Let our global styles.css --navy background show through
      }
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: ["grab", "bubble"] // Combine multiple modes!
        },
        onClick: {
          enable: true,
          mode: "push" // Clicks add extra particles dynamically
        }
      },
      modes: {
        grab: {
          distance: 180,
          links: { opacity: 0.7, color: "#03fbb9" }
        },
        bubble: {
          distance: 200,
          size: 8,       // Expands hovered particles up to a thick size of 12!
          duration: 2,
          opacity: 0.8
        },
        push: {
          quantity: 1    // Spawns 4 fresh dots every single time you click
        }
      }
    },
    particles: {
      color: { value: "#03fbb9" }, // Your custom accent green color hex token
      links: {
        color: "#03fbb9",
        distance: 150,
        enable: true,
        opacity: 0.4,
        width: 2
      },
      move: {
        direction: "none" as const,
        enable: true,
        outModes: { default: "bounce" as const },
        random: false,
        speed: 0.5, // Keeps nodes moving gently across the page canvas
        straight: false
      },
      number: {
        density: { enable: true, area: 500 },
        value: 50 // Total count of floaters across the viewport layout
      },
      opacity: { value: 0.6 },
      shape: { type: "circle" },
      size: { value: { min: 2, max: 5 } }
    },
    detectRetina: true
  };

  async initParticles(engine: Engine): Promise<void> {
    await loadSlim(engine);
  }
}