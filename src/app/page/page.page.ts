import { Component, OnInit, HostListener } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BOOK_PAGES, BookPage } from '../book-data';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router'; // ✅ Add this

@Component({
  standalone: true,
  selector: 'app-page',
  templateUrl: './page.page.html',
  styleUrls: ['./page.page.scss'],
  imports: [CommonModule, IonicModule, RouterModule] // ✅ Add RouterModule
})
export class PagePage implements OnInit {
  pageId: number = 1;
  pageData: BookPage = {
    id: 0,
    content: 'Loading...',
  };
  prevPageId: number | null = null;
  nextPageId: number | null = null;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.pageId = idParam ? +idParam : 1;

    const foundPage = BOOK_PAGES.find(p => p.id === this.pageId);
    this.pageData = foundPage ?? {
      id: 0,
      content: 'This page does not exist.',
    };

    this.prevPageId = this.pageId > 1 ? this.pageId - 1 : null;
    this.nextPageId = this.pageId < BOOK_PAGES.length ? this.pageId + 1 : null;
  }

  @HostListener('document:keydown.arrowRight', ['$event'])
  goNext(event: KeyboardEvent) {
    if (this.nextPageId) {
      this.router.navigate(['/page', this.nextPageId]);
    }
  }

  @HostListener('document:keydown.arrowLeft', ['$event'])
  goPrevious(event: KeyboardEvent) {
    if (this.prevPageId) {
      this.router.navigate(['/page', this.prevPageId]);
    }
  }
}