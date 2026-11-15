import { Routes } from '@angular/router';
import { CvTech } from './components/cv-tech/cv-tech';
import { Color } from './components/color/color';
import { Ttc } from './components/ttc/ttc';

export const routes: Routes = [
  { path: '', component: CvTech },
  { path: 'color', component: Color },
  { path: 'ttc', component: Ttc },
];
