import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

import { RouterModule } from '@angular/router';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
}

interface MilestoneItem {
  year: string;
  title: string;
  description: string;
  icon: string;
}

interface ValueItem {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './about-us.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './about-us.component.scss',
})
export class AboutUsComponent implements OnInit {
  currentYear: number = new Date().getFullYear();

  // What Cloudling is, in facts (no audience or growth figures until there are measured ones)
  stats = [
    { value: '1', label: 'Real cloud lab per learner', icon: 'bi-hdd-stack-fill' },
    { value: '3', label: 'AI agents: tutor, grader, planner', icon: 'bi-robot' },
    { value: 'Top 50', label: 'AWS AIdeas 2025 (as RosettaCloud)', icon: 'bi-trophy-fill' },
  ];

  // Core values section
  coreValues: ValueItem[] = [
    {
      icon: 'bi-terminal-fill',
      title: 'Learn by Doing',
      description:
        'Every lab is a real environment: VS Code, a Docker daemon and a Kubernetes cluster of your own. No simulations and no shared sandboxes.',
    },
    {
      icon: 'bi-lightbulb-fill',
      title: 'Hints Before Answers',
      description:
        'The AI tutor guides you with hints first, so you work the problem out yourself instead of copying a solution.',
    },
    {
      icon: 'bi-globe',
      title: 'Accessibility',
      description:
        'Quality cloud training should be reachable from anywhere with a browser, regardless of location or background.',
    },
    {
      icon: 'bi-shield-check',
      title: 'Integrity',
      description:
        'We say what the platform does today and nothing more, and we keep learners\' data to what the labs need.',
    },
  ];

  // Milestones (dated from the repository and the AIdeas result)
  milestones: MilestoneItem[] = [
    {
      year: '2025',
      title: 'First Version',
      description:
        'Built as RosettaCloud: a real cloud lab in the browser for every learner, with an AI tutor.',
      icon: 'bi-flag-fill',
    },
    {
      year: '2025',
      title: 'AWS AIdeas 2025 Finalist',
      description:
        'RosettaCloud reached the top 50 of AWS AIdeas 2025.',
      icon: 'bi-trophy-fill',
    },
    {
      year: '2026',
      title: 'Rebuilt on Microservices',
      description:
        'The backend moved to Spring Boot 4 microservices on Java 25, with Amazon Nova on Bedrock AgentCore for the tutor, grader and planner agents.',
      icon: 'bi-diagram-3-fill',
    },
    {
      year: '2026',
      title: 'Renamed Cloudling',
      description:
        'RosettaCloud became Cloudling, built by RosettaWorks.',
      icon: 'bi-cloud-fill',
    },
  ];

  // Founder
  leadershipTeam: TeamMember[] = [
    {
      id: 'mohamed-sorour',
      name: 'Mohamed Sorour',
      role: 'Founder',
      bio: 'Senior DevOps engineer in Cairo, Egypt. CKA, AWS DevOps Engineer Professional, AWS Solutions Architect Associate, Terraform Associate, RHCSA and Google Cloud Associate Cloud Engineer; AWS Community Builder and DevOpsDays Cairo 2024 speaker.',
      imageUrl: '/Formal-Personal.jpeg',
      socialLinks: {
        linkedin: 'https://www.linkedin.com/in/mohamedsorour1998/',
      },
    },
  ];

  constructor() {}

  ngOnInit(): void {
    this.addScrollAnimations();
  }

  // Handle image loading errors with placeholder
  handleImageError(event: Event, member: TeamMember): void {
    const target = event.target as HTMLImageElement;
    const initials = this.getInitials(member.name);

    // Hide the img element
    target.style.display = 'none';

    // Create an avatar element
    const parent = target.parentElement;
    if (parent) {
      const avatar = document.createElement('div');
      avatar.className = 'team-avatar';
      avatar.textContent = initials;

      // Generate a color based on the member name for consistency
      const hue = this.getHashCode(member.name) % 360;
      avatar.style.background = `linear-gradient(135deg, hsl(${hue}, 70%, 35%), hsl(${hue}, 80%, 25%))`;

      parent.appendChild(avatar);
    }
  }

  // Generate initials for avatar fallback
  getInitials(name: string): string {
    if (!name) return '';
    const parts = name.split(' ');
    return (
      parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')
    ).toUpperCase();
  }

  // Generate a consistent hash code from a string
  private getHashCode(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0; // Convert to 32bit integer
    }
    return Math.abs(hash);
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
