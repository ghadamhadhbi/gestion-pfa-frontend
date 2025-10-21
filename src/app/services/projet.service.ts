// src/app/services/projet.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProjetDTO } from '../models/projetDTO.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProjetService {
  private apiUrl = environment.apiUrl + '/projets';

  constructor(private http: HttpClient) { }

  /**
   * Get all projects
   */
  getAllProjets(): Observable<ProjetDTO[]> {
    return this.http.get<ProjetDTO[]>(this.apiUrl);
  }

  /**
   * Get projects by status
   */
  getProjetsByEtat(etat: string): Observable<ProjetDTO[]> {
    return this.http.get<ProjetDTO[]>(`${this.apiUrl}/etat/${etat}`);
  }

  /**
   * Get projects by filiere
   */
  getProjetsByFiliere(filiere: string): Observable<ProjetDTO[]> {
    return this.http.get<ProjetDTO[]>(`${this.apiUrl}/filiere/${filiere}`);
  }

  /**
   * Search projects
   */
  searchProjets(term: string): Observable<ProjetDTO[]> {
    return this.http.get<ProjetDTO[]>(`${this.apiUrl}/search?term=${term}`);
  }
}