import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { API_URL } from '../config/api';
import { CvService } from './cv.service';
import { ToastService } from './toast.service';

describe('CvService', () => {
  let service: CvService;
  let http: HttpTestingController;
  let toast: ToastService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CvService);
    http = TestBed.inject(HttpTestingController);
    toast = TestBed.inject(ToastService);
  });

  afterEach(() => http.verify());

  it("récupère les cvs de l'API", async () => {
    const cvs = firstValueFrom(service.getCvs());
    http
      .expectOne(`${API_URL}/personnes`)
      .flush([{ id: 7, name: 'a', firstname: 'b', age: 30, cin: 123, job: 'dev', path: 'x.jpg' }]);
    expect(await cvs).toEqual([
      { id: 7, name: 'a', firstname: 'b', age: 30, cin: '123', job: 'dev', path: 'avatar.svg' },
    ]);
    expect(toast.toasts().length).toBe(0);
  });

  it("affiche les fake cvs et un toast si l'API est en erreur", async () => {
    const cvs = firstValueFrom(service.getCvs());
    http.expectOne(`${API_URL}/personnes`).flush(null, { status: 500, statusText: 'Error' });
    expect((await cvs).length).toBe(5);
    expect(toast.toasts()[0].type).toBe('danger');
  });

  it("renvoie null sans toast si le cv n'existe pas", async () => {
    const cv = firstValueFrom(service.getCvById(42));
    http.expectOne(`${API_URL}/personnes/42`).flush(null, { status: 404, statusText: 'Not Found' });
    expect(await cv).toBeNull();
    expect(toast.toasts().length).toBe(0);
  });

  it("renvoie le fake cv correspondant si l'API est en erreur", async () => {
    const cv = firstValueFrom(service.getCvById(2));
    http.expectOne(`${API_URL}/personnes/2`).error(new ProgressEvent('error'));
    expect((await cv)?.firstname).toBe('Mehdi');
    expect(toast.toasts().length).toBe(1);
  });
});
