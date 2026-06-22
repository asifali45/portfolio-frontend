import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Project } from '../../../services/project'; // Adjust path back to your service
import Swal from 'sweetalert2';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class ProjectsComponent implements OnInit {
  private projectService = inject(Project);
  myProjects: any[] = [];

  newProjectData = {
    title: '',
    description: '',
    techStack: '',
    githubUrl: ''
  };

  ngOnInit(): void {
    this.loadDatabaseProjects();
  }

  loadDatabaseProjects(): void {
    this.projectService.getProjects().subscribe({
      next: (data) => this.myProjects = data,
      error: (err) => console.error(err)
    });
  }

  onAddProjectSubmit(): void {
    if (!this.newProjectData.title || !this.newProjectData.techStack) {
      Swal.fire('Required Fields Missing', 'Please fill out both fields!', 'warning');
      return;
    }

    this.projectService.addProject(this.newProjectData).subscribe({
      next: () => {
        Swal.fire({ title: 'Project Saved!', icon: 'success', timer: 2000, showConfirmButton: false });
        this.loadDatabaseProjects(); 
        this.newProjectData = { title: '', description: '', techStack: '', githubUrl: '' };
      },
      error: (err) => console.error(err)
    });
  }

  onDeleteClick(projectId: number): void {
    Swal.fire({
      title: 'Are you sure?',
      text: "This will permanently remove this project!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        this.projectService.deleteProject(projectId).subscribe({
          next: () => {
            Swal.fire('Deleted!', 'Project removed from MySQL.', 'success');
            this.loadDatabaseProjects();
          },
          error: (err) => console.error(err)
        });
      }
    });
  }
}