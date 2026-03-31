import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';

import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactComponent, ReactiveFormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize contact form', () => {
    expect(component.contactForm).toBeDefined();
    expect(component.contactForm.get('name')).toBeDefined();
    expect(component.contactForm.get('email')).toBeDefined();
    expect(component.contactForm.get('phone')).toBeDefined();
    expect(component.contactForm.get('subject')).toBeDefined();
    expect(component.contactForm.get('message')).toBeDefined();
  });

  it('should validate required fields', () => {
    const form = component.contactForm;
    expect(form.valid).toBeFalsy();

    form.patchValue({
      name: 'John Doe',
      email: 'john@example.com',
      phone: '1234567890',
      subject: 'general',
      message: 'Test message'
    });

    expect(form.valid).toBeTruthy();
  });

  it('should validate email format', () => {
    const emailControl = component.contactForm.get('email');
    emailControl?.setValue('invalid-email');
    expect(emailControl?.hasError('email')).toBeTruthy();

    emailControl?.setValue('valid@email.com');
    expect(emailControl?.hasError('email')).toBeFalsy();
  });

  it('should call onSubmit when form is valid', () => {
    spyOn(window, 'alert');
    component.contactForm.patchValue({
      name: 'John Doe',
      email: 'john@example.com',
      phone: '1234567890',
      subject: 'general',
      message: 'Test message'
    });

    component.onSubmit();
    expect(window.alert).toHaveBeenCalledWith('Thank you for your message! A draft email has been opened to akpnman@gmail.com.');
  });

  it('should reset form on reset', () => {
    component.contactForm.patchValue({
      name: 'John Doe',
      email: 'john@example.com',
      phone: '1234567890',
      subject: 'general',
      message: 'Test message'
    });

    component.onReset();
    expect(component.contactForm.get('name')?.value).toBeNull();
    expect(component.contactForm.get('email')?.value).toBeNull();
  });
});
