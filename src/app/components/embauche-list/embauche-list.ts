import { Component, inject } from '@angular/core';
import { EmbaucheService } from '../../service/embauche.service';

@Component({
  selector: 'app-embauche-list',
  template: `
    <h3>Cvs embauchés</h3>
    <ul class="list-group">
      @for (cv of embaucheService.embauches(); track cv.id) {
        <li class="list-group-item">{{ cv.firstname }} {{ cv.name }} - {{ cv.job }}</li>
      } @empty {
        <li class="list-group-item text-body-secondary">Personne n'est embauché pour le moment.</li>
      }
    </ul>
  `,
})
export class EmbaucheList {
  embaucheService = inject(EmbaucheService);
}
