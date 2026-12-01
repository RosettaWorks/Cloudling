import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { FaqComponent, FaqItem } from '../faq/faq.component';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [ReactiveFormsModule, FaqComponent],
  templateUrl: './contact-us.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './contact-us.component.scss',
})
export class ContactUsComponent implements OnInit {
  contactForm: FormGroup;
  formSubmitted = false;
  formSuccess = false;
  formError = false;

  // The one address that reaches a person (the owner's mailbox)
  readonly contactEmail = 'sorour@rosettacloud.ai';

  // FAQs data
  faqItems: FaqItem[] = [
    {
      question: 'How do I get help with a lab?',
      answer:
        'Email sorour@rosettacloud.ai with the lab you were in and what happened. A person reads every message.',
    },
    {
      question: 'Do I pay for Cloudling?',
      answer:
        'Cloudling takes no payments today, so there is nothing to buy or refund.',
    },
    {
      question: 'Who runs Cloudling?',
      answer:
        'Cloudling is built by RosettaWorks, founded by Mohamed Sorour, a senior DevOps engineer in Cairo, Egypt. It was first built as RosettaCloud, an AWS AIdeas 2025 top-50 finalist.',
    },
  ];

  constructor(private fb: FormBuilder) {

    // Initialize form
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [
        '',
        [Validators.pattern('^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s./0-9]*$')],
      ],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]],
      acceptTerms: [false, Validators.requiredTrue],
    });
  }

  ngOnInit(): void {
    this.addScrollAnimations();
  }

  // Form submission
  onSubmit(): void {
    this.formSubmitted = true;
    if (this.contactForm.valid) {
      // No backend takes messages: open the visitor's email app with the message, addressed to a
      // person, instead of pretending it was sent.
      const v = this.contactForm.value;
      const body = [v.message, '', `From: ${v.name} <${v.email}>`, v.phone ? `Phone: ${v.phone}` : '']
        .filter((line, i, all) => line !== '' || i < all.length - 1)
        .join('\n');
      const url = `mailto:${this.contactEmail}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
      if (typeof window !== 'undefined') {
        window.location.href = url;
      }
      this.formSuccess = true;
      this.formError = false;
      this.formSubmitted = false;
    } else {
      // Mark all fields as touched to trigger validation messages
      Object.keys(this.contactForm.controls).forEach((key) => {
        const control = this.contactForm.get(key);
        control?.markAsTouched();
      });
      this.formSubmitted = false;
    }
  }

  // Form validation helpers
  hasError(controlName: string, errorName: string): boolean {
    const control = this.contactForm.get(controlName);
    return !!control && control.touched && control.hasError(errorName);
  }

  // Add scroll animations
  private addScrollAnimations(): void {
    if (
      typeof document !== 'undefined' &&
      typeof IntersectionObserver !== 'undefined'
    ) {
      const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      }, options);

      // Observe elements with animation classes
      setTimeout(() => {
        document.querySelectorAll('.animate-on-scroll').forEach((el) => {
          observer.observe(el);
        });
      }, 100);
    }
  }
}
