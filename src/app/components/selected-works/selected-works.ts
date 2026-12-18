import { Component, ElementRef, ViewChild, computed, signal } from '@angular/core';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { PORTFOLIO, FEATURED_PROJECTS } from '../../data/portfolio.data';

type Project = (typeof PORTFOLIO.projects)[number];

@Component({
  selector: 'app-selected-works',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './selected-works.html',
  styleUrl: './selected-works.scss',
  host: { '(document:keydown.escape)': 'close()' },
})
export class SelectedWorksComponent {
  @ViewChild('row') row!: ElementRef<HTMLElement>;

  private featured = FEATURED_PROJECTS.map(
    (f) => PORTFOLIO.projects.find((p) => p.name === f.name && p.platform === f.platform)!,
  );

  private others = PORTFOLIO.projects.filter((p) => !this.featured.includes(p));

  showAll = signal(false);
  works = computed(() => (this.showAll() ? [...this.featured, ...this.others] : this.featured));

  /** Letter shown in place of a missing thumbnail. */
  initial(name: string): string {
    return name.trim().charAt(0).toUpperCase();
  }

  /** Stable hue per project so each placeholder gets its own soft tint. */
  hue(name: string): number {
    return [...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 360;
  }

  toggleAll() {
    this.showAll.update((v) => !v);
  }

  selected = signal<Project | null>(null);
  private lastTrigger: HTMLElement | null = null;

  scroll(direction: 'left' | 'right') {
    const amount = 340 * (direction === 'left' ? -1 : 1);
    this.row.nativeElement.scrollBy({ left: amount, behavior: 'smooth' });
  }

  open(work: Project, event: Event) {
    this.lastTrigger = event.currentTarget as HTMLElement;
    this.selected.set(work);
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('work-modal-close')?.focus());
  }

  close() {
    if (!this.selected()) return;
    this.selected.set(null);
    document.body.style.overflow = '';
    this.lastTrigger?.focus();
  }
}
