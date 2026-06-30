import { Component } from '@angular/core';

@Component({
  selector: 'app-project-card',
  imports: [],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCardComponent {
  // Define our component data variables here:
  projectTitle: string = 'Personal Portfolio';
  projectTech: string = '.NET Core 8 & Angular 21';
  projectStatus: string = 'In Progress';
}
