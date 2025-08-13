import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BOOK_PAGES, BookPage } from '../book-data';

@Component({
  standalone: true,
  selector: 'app-toc',
  templateUrl: './toc.page.html',
  styleUrls: ['./toc.page.scss'],
  imports: [CommonModule, IonicModule, FormsModule, RouterModule]
})
export class TocPage {
  bookPages: BookPage[] = BOOK_PAGES.filter(p => p.chapter); // ✅ Filtered for TOC
}