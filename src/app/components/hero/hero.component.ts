import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { profile } from '../../data/profile';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  readonly familiarTools = ['Angular', 'TypeScript', 'PHP', 'SQL', 'Supabase', 'Git'];

  personalInfo = {
    ...profile,
    description: 'I have experience in IT support, system troubleshooting, and preparing transaction reports. I’ve also worked on web projects and am continuing to build my development skills.'
  };
}
