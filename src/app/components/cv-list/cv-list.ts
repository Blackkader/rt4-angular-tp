import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cv } from '../../model/cv';
import { CvItem } from '../cv-item/cv-item';

@Component({
  imports: [CvItem, RouterLink],
  selector: 'app-cv-list',
  template: `
    <div class="list-group">
      @for (cv of cvs(); track cv.id) {
        <div
          class="list-group-item d-flex align-items-center"
          [class.list-group-item-primary]="$odd"
          [class.active]="cv.id === selectedId()"
        >
          <button
            type="button"
            class="border-0 bg-transparent p-0 d-flex align-items-center flex-grow-1 text-start text-reset"
            (click)="selectCv.emit(cv)"
          >
            <app-cv-item [cv]="cv" />
          </button>
          <a
            class="btn btn-sm ms-2"
            [class.btn-outline-light]="cv.id === selectedId()"
            [class.btn-outline-primary]="cv.id !== selectedId()"
            [routerLink]="['/cv', cv.id]"
            [attr.aria-label]="'Détails de ' + cv.firstname + ' ' + cv.name"
            >Détails</a
          >
        </div>
      } @empty {
        <p>Aucun cv inscrit.</p>
      }
    </div>
  `,
})
export class CvList {
  cvs = input.required<Cv[]>();
  selectedId = input<number | null>(null);
  selectCv = output<Cv>();
}
