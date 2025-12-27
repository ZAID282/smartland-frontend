import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm: FormGroup;
  isSubmitting = false;
  submitted = false;

  contactInfo = [
    {
      icon: 'email',
      title: 'البريد الإلكتروني',
      value: 'info@smartland.jo',
      link: 'mailto:info@smartland.jo'
    },
    {
      icon: 'phone',
      title: 'الهاتف',
      value: '+962 6 123 4567',
      link: 'tel:+96261234567'
    },
    {
      icon: 'location_on',
      title: 'العنوان',
      value: 'عمان، الأردن',
      link: null
    },
    {
      icon: 'schedule',
      title: 'ساعات العمل',
      value: 'الأحد - الخميس: 9:00 ص - 5:00 م',
      link: null
    }
  ];



  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      
      // Simulate API call
      setTimeout(() => {
        this.isSubmitting = false;
        this.submitted = true;
        this.contactForm.reset();
        
        // Reset success message after 5 seconds
        setTimeout(() => {
          this.submitted = false;
        }, 5000);
      }, 1500);
    }
  }

  getErrorMessage(fieldName: string): string {
    const field = this.contactForm.get(fieldName);
    
    if (field?.hasError('required')) {
      return 'هذا الحقل مطلوب';
    }
    if (field?.hasError('email')) {
      return 'البريد الإلكتروني غير صحيح';
    }
    if (field?.hasError('minlength')) {
      return `الحد الأدنى ${field.errors?.['minlength'].requiredLength} أحرف`;
    }
    if (field?.hasError('pattern')) {
      return 'رقم الهاتف يجب أن يكون 10 أرقام';
    }
    
    return '';
  }
}