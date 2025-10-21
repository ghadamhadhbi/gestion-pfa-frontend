import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent implements OnInit {
  userName: string = 'Sarra Chtioul';
  unreadNotifications: number = 0;

  constructor() { }

  ngOnInit(): void {
    // Ici vous pourriez charger les données utilisateur depuis un service
  }

  toggleNotifications(): void {
    console.log('Toggle notifications');
    // Implémenter la logique d'affichage des notifications
  }
}