import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Anish Bhowmik');
  protected readonly menuOpen = signal(false);

  protected readonly skills = [
    { name: 'Java', icon: 'Jv', category: 'Programming', level: 86 },
    { name: 'Python', icon: 'Py', category: 'AI & ML', level: 92 },
    { name: 'C', icon: 'C', category: 'Systems', level: 78 },
    { name: 'Angular', icon: 'Ng', category: 'Frontend', level: 84 },
    { name: 'MySQL', icon: 'SQL', category: 'Database', level: 82 },
    { name: 'AWS', icon: 'AWS', category: 'Cloud', level: 76 },
    { name: 'Git', icon: 'Git', category: 'Developer Tools', level: 88 },
    { name: 'RPA', icon: 'RPA', category: 'Automation', level: 80 },
  ];

  protected readonly projects = [
    {
      number: '01',
      title: 'Cardiovascular Disease Prediction',
      category: 'Machine Learning',
      description: 'An end-to-end Python workflow that uses classification algorithms to analyze health data and predict cardiovascular disease risk.',
      tags: ['Python', 'EDA', 'Classification', 'ML'],
    },
    {
      number: '02',
      title: 'Space Invaders',
      category: 'Game Development',
      description: 'A classic arcade game featuring responsive player movement, enemy spawning, shooting, collision detection, and score tracking.',
      tags: ['Python', 'Game Logic', 'Collisions'],
    },
  ];

  protected readonly education = [
    { period: '2022 - 2026', institution: 'Narula Institute of Technology', degree: 'B.Tech - CSE (AI & ML)', result: 'CGPA 8.32', location: 'Kolkata' },
    { period: '2020 - 2021', institution: 'Anandanagar A. C. Roy High School', degree: 'Higher Secondary - PCMB', result: '85.4%', location: 'Hooghly' },
    { period: '2018 - 2019', institution: 'Anandanagar A. C. Roy High School', degree: 'Secondary', result: '89.85%', location: 'Hooghly' },
  ];

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
