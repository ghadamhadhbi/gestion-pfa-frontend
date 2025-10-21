import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './sidebar/sidebar.component';
import { LucideAngularModule, CalendarDays, Briefcase, BarChart4, FileText, GraduationCap, LogOut } from 'lucide-angular';
import { FormsModule } from '@angular/forms';
import { SidebarEtudiantComponent } from './sidebar-etudiant/sidebar-etudiant.component';
import { SidebarEnseignantComponent } from './sidebar-enseignant/sidebar-enseignant.component';
import { UserProfileComponent } from './user-profile/user-profile.component'; 

@NgModule({
  declarations: [
    SidebarComponent,
    SidebarEtudiantComponent,
    SidebarEnseignantComponent,
    UserProfileComponent
  ],
  imports: [
    CommonModule,
    FormsModule ,
    LucideAngularModule.pick({
      CalendarDays,
      Briefcase, 
      BarChart4,
      FileText,
      GraduationCap,
      LogOut
    })
  ],
  exports: [
    SidebarComponent,
    FormsModule,
    SidebarEnseignantComponent,
    SidebarEtudiantComponent,
    UserProfileComponent
  ]
})
export class SharedModule { }
