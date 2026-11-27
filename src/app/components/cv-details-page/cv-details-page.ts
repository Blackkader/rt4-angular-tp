import { Component, inject, input, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { NgOptimizedImage } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Cv } from '../../model/cv';
import { AuthService } from '../../service/auth.service';
import { CvService } from '../../service/cv.service';
import { EmbaucheService } from '../../service/embauche.service';
import { ToastService } from '../../service/toast.service';

@Component({
  imports: [NgOptimizedImage, RouterLink],
  selector: 'app-cv-details-page',
  template: `
    @if (cvResource.isLoading()) {
      <div class="alert alert-info">Chargement...</div>
    } @else {
      @if (cvResource.value(); as cv) {
        <div class="card col-md-6">
          <div class="card-body">
            <img
              [ngSrc]="'images/' + cv.path"
              width="100"
              height="100"
              class="rounded-circle mb-3"
              [alt]="'Photo de ' + cv.firstname"
            />
            <h2 class="card-title">{{ cv.firstname }} {{ cv.name }}</h2>
            <dl class="row">
              <dt class="col-4">Métier</dt>
              <dd class="col-8">{{ cv.job }}</dd>
              <dt class="col-4">Âge</dt>
              <dd class="col-8">{{ cv.age }}</dd>
              <dt class="col-4">CIN</dt>
              <dd class="col-8">{{ cv.cin }}</dd>
            </dl>
            <button
              type="button"
              class="btn btn-danger me-2"
              [disabled]="deleting()"
              (click)="delete(cv)"
            >
              Supprimer
            </button>
            <a class="btn btn-outline-secondary" routerLink="/">Retour à la liste</a>
          </div>
        </div>
      } @else {
        <div class="alert alert-warning">Ce cv n'existe pas.</div>
        <a routerLink="/">Retour à la liste</a>
      }
    }
  `,
})
export class CvDetailsPage {
  private readonly cvService = inject(CvService);
  private readonly embaucheService = inject(EmbaucheService);
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  id = input.required({ transform: (value: string) => Number(value) });

  protected readonly cvResource = rxResource({
    params: () => this.id(),
    stream: ({ params }) => this.cvService.getCvById(params),
  });
  protected readonly deleting = signal(false);

  delete(cv: Cv) {
    this.deleting.set(true);
    this.cvService.deleteCv(cv.id).subscribe({
      next: () => {
        this.embaucheService.retirer(cv.id);
        this.toast.success(`Le cv de ${cv.firstname} ${cv.name} a été supprimé.`);
        this.router.navigate(['']);
      },
      error: (error) => {
        this.deleting.set(false);
        if (error.status === 401) {
          this.auth.logout();
          this.toast.error('Session expirée, reconnectez-vous.');
          this.router.navigate(['login'], { queryParams: { returnUrl: this.router.url } });
        } else {
          this.toast.error('La suppression a échoué.');
        }
      },
    });
  }
}
