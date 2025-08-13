import { NgModule } from '@angular/core';
import { TocPage } from './toc.page';
import { TocPageRoutingModule } from './toc-routing.module';

@NgModule({
  imports: [
    TocPageRoutingModule,
    TocPage 
  ]
})
export class TocPageModule {}