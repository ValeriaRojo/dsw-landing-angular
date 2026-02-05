import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-documentation-screen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './documentation-screen.html',
  styleUrl: './documentation-screen.scss'
})
export class DocumentationScreen implements OnInit, OnDestroy {
  slides = [
    { title: 'NodeJS', img: 'assets/images/nodejs.svg' },
    { title: 'TypeScript', img: 'assets/images/typescript.svg' },
    { title: 'Angular', img: 'assets/images/angular.svg' },
    { title: 'NPM', img: 'assets/images/npm.svg' }
  ];

  current = 0;
  intervalId: any = null;

  ngOnInit() {
    this.startAuto();
  }

  ngOnDestroy() {
    this.stopAuto();
  }

  startAuto() {
    this.stopAuto();
    this.intervalId = setInterval(() => this.next(), 3500);
  }

  stopAuto() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  prev() {
    this.current = (this.current - 1 + this.slides.length) % this.slides.length;
  }

  next() {
    this.current = (this.current + 1) % this.slides.length;
  }

  goTo(index: number) {
    this.current = index % this.slides.length;
  }
}
