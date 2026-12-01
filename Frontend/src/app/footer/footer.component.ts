import { Component, ChangeDetectionStrategy } from '@angular/core';

import { RouterModule, Router } from '@angular/router';
import { ScrollService } from '../services/scroll.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  year: number = new Date().getFullYear();

  // Only accounts that exist: the founder's LinkedIn (Cloudling has no social accounts of its own)
  socialLinks = [
    {
      icon: 'bi-linkedin',
      url: 'https://www.linkedin.com/in/mohamedsorour1998/',
      label: 'LinkedIn (founder)',
    },
  ];

  // Footer navigation links
  navigationLinks = [
    { name: 'Home', route: '/' },
    { name: 'Courses', route: '/courses' },
    { name: 'Instructors', route: '/instructors' },
    { name: 'About Us', route: '/about' },
    { name: 'Contact', route: '/contact' },
  ];

  // Legal links
  legalLinks = [
    { name: 'Privacy Policy', route: '/privacy' },
    { name: 'Terms of Service', route: '/terms' },
    { name: 'Accessibility', route: '/accessibility' },
  ];

  constructor(private router: Router, private scrollService: ScrollService) {}

  /**
   * Navigate to a route and scroll to top
   * @param route The route to navigate to
   */
  navigateWithScroll(route: string): void {
    // If we're already on the route, just scroll to top
    if (this.router.url === route) {
      this.scrollService.scrollToTop();
    } else {
      // Otherwise, navigate to the route
      // The scroll service will handle scrolling on navigation
      this.router.navigateByUrl(route);
    }
  }
}
