import { inject, Service, signal } from '@angular/core';
import { Cv } from '../model/cv';
import { ToastService } from './toast.service';

/** Au-delà de ce nombre d'embauchés, le budget est dépassé. */
export const BUDGET_MAX_EMBAUCHES = 3;

@Service()
export class EmbaucheService {
  private readonly toast = inject(ToastService);
  private readonly _embauches = signal<Cv[]>([]);
  readonly embauches = this._embauches.asReadonly();

  estEmbauche(cv: Cv): boolean {
    return this._embauches().some((embauche) => embauche.id === cv.id);
  }

  /** Embauche un cv. Retourne false s'il était déjà embauché. */
  embaucher(cv: Cv): boolean {
    if (this.estEmbauche(cv)) return false;
    this._embauches.update((liste) => [...liste, cv]);
    if (this._embauches().length > BUDGET_MAX_EMBAUCHES) {
      this.toast.error('Attention : le budget a été dépassé !');
    }
    return true;
  }

  retirer(id: number) {
    this._embauches.update((liste) => liste.filter((cv) => cv.id !== id));
  }
}
