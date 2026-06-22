import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class Project {
  // 1. Inject the Angular HTTP Client tool
  private http = inject(HttpClient);
  // 2. Define your local .NET API URL (Double check your local port number!)
  private apiUrl = 'https://localhost:44395/api/portfolio';
  // 3. Create a function that components can call to fetch data
  getProjects(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // CREATE (POST) - Sends a new project object payload to the backend
  addProject(newProject: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, newProject);
  }

  // DELETE (DELETE) - Appends the ID to the URL path (e.g., /api/portfolio/5)
  deleteProject(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
