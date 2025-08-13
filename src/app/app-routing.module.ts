import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'toc',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () =>
      import('./home/home.module').then(m => m.HomePageModule)
  },
  {
    path: 'cover',
    loadChildren: () =>
      import('./cover/cover.module').then(m => m.CoverModule) // ✅ fixed name
  },
  {
    path: 'toc',
    loadChildren: () =>
      import('./toc/toc.module').then(m => m.TocPageModule)
  },
  {
    path: 'page/:id',
    loadChildren: () =>
      import('./page/page.module').then(m => m.PagePageModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule {}