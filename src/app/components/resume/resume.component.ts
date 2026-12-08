import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { createResumePdf } from './resume-pdf';
import { profile, education, experiences, achievements, skills } from '../../data/profile';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.css'
})
export class ResumeComponent {
  profile = profile;
  education = education;
  experience = experiences;
  achievements = achievements;
  skills = {
    technical: [...skills.languages, ...skills.frameworks],
    tools: skills.tools,
    databases: skills.databases,
    support: skills.support,
    soft: skills.softSkills
  };

  downloadPDF(): void {
    createResumePdf().save('Jamille_Anonuevo_Resume.pdf');
  }
}
