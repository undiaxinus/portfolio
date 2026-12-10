import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { profile, skills, education, experiences } from '../../data/profile';

interface Experience {
  year: string;
  title: string;
  company: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  profile = profile;
  skills = skills;
  education = education;
  experiences: Experience[] = experiences.map(exp => ({
    year: exp.period,
    title: exp.position,
    company: exp.company,
    description: exp.responsibilities.join(' '),
    image: exp.image
  }));
}
