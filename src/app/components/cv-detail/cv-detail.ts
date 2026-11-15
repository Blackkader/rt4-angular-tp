import { Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Cv } from '../../model/cv';

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-cv-detail',
  template: `
    <div class="card text-center">
      <div class="card-body">
        <img
          [ngSrc]="'images/' + cv().path"
          width="80"
          height="80"
          class="rounded-circle mb-3"
          [alt]="'Photo de ' + cv().firstname"
        />
        <h3 class="card-title">{{ cv().firstname }} {{ cv().name }}</h3>
        <p class="card-text">{{ cv().job }}</p>
        <dl class="row">
          <dt class="col-6">Âge</dt>
          <dd class="col-6">{{ cv().age }}</dd>
          <dt class="col-6">CIN</dt>
          <dd class="col-6">{{ cv().cin }}</dd>
        </dl>
      </div>
    </div>
  `,
})
export class CvDetail {
  cv = input.required<Cv>();
}
