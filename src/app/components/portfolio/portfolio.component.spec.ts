import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortfolioComponent } from './portfolio.component';

describe('PortfolioComponent', () => {
  let component: PortfolioComponent;
  let fixture: ComponentFixture<PortfolioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PortfolioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('features the capstone once and links to all three project categories', () => {
    const page = fixture.nativeElement as HTMLElement;
    const capstone = page.querySelector('#featured-project');
    expect(capstone?.textContent).toContain('Jeepney Locator');
    expect(page.querySelector('.featured')?.textContent).toContain('Best in Capstone Project');
    expect(Array.from(page.querySelectorAll('.project-jump a')).map(a => a.getAttribute('href')))
      .toEqual(['/portfolio#web-work', '/portfolio#bank-work', '/portfolio#hardware-work']);
    expect(page.querySelector('/portfolio#web-work')?.textContent).not.toContain('Jeepney Locator');
  });

  it('shows a neutral placeholder and no demo link for confidential work', () => {
    const page = fixture.nativeElement as HTMLElement;
    const placeholders = Array.from(page.querySelectorAll('.protected-image'));
    expect(placeholders.length).toBe(2);
    for (const placeholder of placeholders) {
      const card = placeholder.closest('article')!;
      expect(card.querySelector('a[href]')).toBeNull();
      expect(card.querySelector('.project-media img')).toBeNull();
      expect(card.textContent).toContain('demo restricted');
    }
  });

});
