// src/app/services/etudiant.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Etudiant } from '../models/etudiant.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EtudiantService {
  private apiUrl = 'http://localhost:8081/api/etudiants'; // Adjust this URL based on your backend configuration
 

  constructor(private http: HttpClient) { }

  /**
   * Get a student by their matricule
   */
  getEtudiantByMatricule(matricule: string): Observable<Etudiant> {
    return this.http.get<Etudiant>(`${this.apiUrl}/matricule/${matricule}`);
  }

  /**
   * Get a student by ID
   */
  getEtudiantById(id: number): Observable<Etudiant> {
    return this.http.get<Etudiant>(`${this.apiUrl}/${id}`);
  }

  /**
   * Create or update a student
   */
  saveEtudiant(etudiant: Etudiant): Observable<Etudiant> {
    if (etudiant.id) {
      return this.http.put<Etudiant>(`${this.apiUrl}/${etudiant.id}`, etudiant);
    } else {
      return this.http.post<Etudiant>(this.apiUrl, etudiant);
    }
  }
}