import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('shows selected credentials without an embedded gallery', () => {
    const section = (fixture.nativeElement as HTMLElement).querySelector('#certificates-awards')!;
    expect(section.textContent).toContain('Best in Capstone Project');
    expect(section.querySelectorAll('li').length).toBe(3);
    expect(section.querySelector('a[href="/portfolio"]')).not.toBeNull();
    expect(section.querySelector('a[href^="https://www.canva.com/"]')?.getAttribute('target')).toBe('_blank');
    expect(section.querySelector('iframe')).toBeNull();
  });
});
