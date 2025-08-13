import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PagePage } from './page.page';

const routes: Routes = [
  {
    path: '',
    component: PagePage
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
    PagePage // ✅ Import instead of declaring
  ]
})
export class PagePageModule {}