import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SpacesRoutingModule } from './spaces-routing.module';
import { SpacesComponent } from './spaces.component';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { FullCalendarModule } from '@fullcalendar/angular';


@NgModule({
  declarations: [
    SpacesComponent
  ],
  imports: [
    CommonModule,
    SpacesRoutingModule,
    MatButtonModule,
    MatCardModule,
    FullCalendarModule
  ]
})
export class SpacesModule { }
