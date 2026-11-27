import { TestBed } from '@angular/core/testing';
import { EmbaucheService } from './embauche.service';
import { ToastService } from './toast.service';
import { Cv } from '../model/cv';

const cv = (id: number): Cv => ({
  id,
  name: 'n',
  firstname: 'f',
  age: 20,
  cin: '1',
  job: 'j',
  path: 'cv.svg',
});

describe('EmbaucheService', () => {
  let service: EmbaucheService;
  let toast: ToastService;

  beforeEach(() => {
    service = TestBed.inject(EmbaucheService);
    toast = TestBed.inject(ToastService);
  });

  it("n'embauche pas deux fois le même cv", () => {
    expect(service.embaucher(cv(1))).toBe(true);
    expect(service.embaucher(cv(1))).toBe(false);
    expect(service.embauches().length).toBe(1);
  });

  it('alerte uniquement au-delà de 3 embauchés', () => {
    [1, 2, 3].forEach((id) => service.embaucher(cv(id)));
    expect(toast.toasts().length).toBe(0);
    service.embaucher(cv(4));
    expect(toast.toasts()).toEqual([
      expect.objectContaining({ type: 'danger', message: 'Attention : le budget a été dépassé !' }),
    ]);
  });

  it('retire un cv des embauchés', () => {
    service.embaucher(cv(1));
    service.embaucher(cv(2));
    service.retirer(1);
    expect(service.embauches().map((c) => c.id)).toEqual([2]);
  });
});
