import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows validation errors without opening a Gmail tab', () => {
    const open = spyOn(window, 'open');
    component.onSubmit();
    fixture.detectChanges();

    expect(open).not.toHaveBeenCalled();
    expect(fixture.nativeElement.querySelector('#contact-name-error')).not.toBeNull();
  });

  it('prepares an encoded draft and only claims it is ready to review', () => {
    const draft = { opener: {}, location: { href: '' } };
    spyOn(window, 'open').and.returnValue(draft as unknown as Window);
    component.contactForm.setValue({
      name: 'Jamie Example',
      subject: 'Question & ideas',
      message: 'Could we discuss an upcoming project?'
    });
    component.onSubmit();
    fixture.detectChanges();

    const url = new URL(draft.location.href);
    expect(url.origin).toBe('https://mail.google.com');
    expect(url.searchParams.get('subject')).toBe('Question & ideas');
    expect(url.searchParams.get('body')).toContain('Name: Jamie Example');
    expect(draft.opener).toBeNull();
    expect(fixture.nativeElement.querySelector('[role="status"]').textContent).toContain('Review and send');
  });

  it('preserves the message if the browser blocks the Gmail popup', () => {
    spyOn(window, 'open').and.returnValue(null);
    component.contactForm.setValue({
      name: 'Jamie Example',
      subject: 'Project inquiry',
      message: 'Could we discuss an upcoming project?'
    });
    component.onSubmit();
    fixture.detectChanges();

    expect(component.contactForm.value.subject).toBe('Project inquiry');
    expect(fixture.nativeElement.querySelector('[role="alert"]')).not.toBeNull();
  });
});
