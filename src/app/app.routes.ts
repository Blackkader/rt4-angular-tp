import { Routes } from '@angular/router';
import { CvTech } from './components/cv-tech/cv-tech';
import { CvDetailsPage } from './components/cv-details-page/cv-details-page';
import { Login } from './components/login/login';
import { TodoBoard } from './components/todo-board/todo-board';
import { WeekTodo } from './components/week-todo/week-todo';
import { MiniWord } from './components/mini-word/mini-word';
import { Color } from './components/color/color';
import { Ttc } from './components/ttc/ttc';
import { RainbowDemo } from './components/rainbow/rainbow';
import { authGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: CvTech },
  { path: 'cv/:id', component: CvDetailsPage, canActivate: [authGuard] },
  { path: 'login', component: Login, canActivate: [guestGuard] },
  { path: 'todo', component: TodoBoard },
  { path: 'week-todo', component: WeekTodo },
  { path: 'mini-word', component: MiniWord },
  { path: 'color', component: Color },
  { path: 'ttc', component: Ttc },
  { path: 'rainbow', component: RainbowDemo },
];
