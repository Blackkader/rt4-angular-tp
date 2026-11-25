import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { API_URL } from '../config/api';
import { Cv } from '../model/cv';
import { ToastService } from './toast.service';

const LOCAL_IMAGES = ['cv.svg', 'avatar.svg'];

// L'API renvoie le cin en nombre et des noms d'images qu'on n'a pas dans public/images.
function toCv(cv: Cv): Cv {
  return {
    ...cv,
    cin: String(cv.cin),
    path: LOCAL_IMAGES.includes(cv.path) ? cv.path : 'avatar.svg',
  };
}

@Service()
export class CvService {
  private readonly http = inject(HttpClient);
  private readonly toast = inject(ToastService);
  private readonly url = `${API_URL}/personnes`;

  private readonly fakeCvs: Cv[] = [
    {
      id: 1,
      name: 'Chaabane',
      firstname: 'Mahdi',
      age: 25,
      cin: '09876543',
      job: 'Développeur web',
      path: 'cv.svg',
    },
    {
      id: 2,
      name: 'Fkih',
      firstname: 'Mehdi',
      age: 31,
      cin: '01234567',
      job: 'Data analyst',
      path: 'cv.svg',
    },
    {
      id: 3,
      name: 'Ben Ali',
      firstname: 'Sarra',
      age: 28,
      cin: '05556677',
      job: 'Designer UI/UX',
      path: 'avatar.svg',
    },
    {
      id: 4,
      name: 'Trabelsi',
      firstname: 'Yassine',
      age: 35,
      cin: '07778899',
      job: 'DevOps',
      path: 'avatar.svg',
    },
    {
      id: 5,
      name: 'Gharbi',
      firstname: 'Ines',
      age: 23,
      cin: '04443322',
      job: 'Testeuse QA',
      path: 'avatar.svg',
    },
  ];

  getCvs(): Observable<Cv[]> {
    return this.http.get<Cv[]>(this.url).pipe(
      map((cvs) => cvs.map(toCv)),
      catchError(() => {
        this.toast.error("Problème avec l'API : les cvs affichés sont des cvs de test.");
        return of(this.fakeCvs);
      }),
    );
  }

  getCvById(id: number): Observable<Cv | null> {
    return this.http.get<Cv>(`${this.url}/${id}`).pipe(
      map(toCv),
      catchError((error) => {
        // 404 : le cv n'existe pas, l'API n'est pas en panne.
        if (error.status === 404) return of(null);
        this.toast.error("Problème avec l'API : le cv affiché est un cv de test.");
        return of(this.fakeCvs.find((cv) => cv.id === id) ?? null);
      }),
    );
  }

  deleteCv(id: number): Observable<unknown> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
