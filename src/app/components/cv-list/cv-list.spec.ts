import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Cv } from '../../model/cv';
import { CvList } from './cv-list';

const cv = (id: number, firstname: string): Cv => ({
  id, name: 'N', firstname, age: 20, cin: '1', job: 'j', path: 'avatar.svg',
});

describe('CvList', () => {
  async function setup() {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(CvList);
    fixture.componentRef.setInput('cvs', [cv(1, 'Ali'), cv(2, 'Sara'), cv(3, 'Omar')]);
    await fixture.whenStable();
    return fixture;
  }

  it('affiche un bouton Détails vers /cv/:id dans chaque cv', async () => {
    const fixture = await setup();
    const links = [...fixture.nativeElement.querySelectorAll('a')] as HTMLAnchorElement[];
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['/cv/1', '/cv/2', '/cv/3']);
    expect(links.every((a) => a.textContent?.trim() === 'Détails')).toBe(true);
  });

  it('émet le cv au clic sur son nom, sans passer par Détails', async () => {
    const fixture = await setup();
    const emitted: Cv[] = [];
    fixture.componentInstance.selectCv.subscribe((c) => emitted.push(c));
    const rows = fixture.nativeElement.querySelectorAll('button');
    (rows[1] as HTMLButtonElement).click();
    expect(emitted.map((c) => c.id)).toEqual([2]);
  });

  it('alterne les couleurs une ligne sur deux', async () => {
    const fixture = await setup();
    const items = [...fixture.nativeElement.querySelectorAll('.list-group-item')] as HTMLElement[];
    expect(items.map((i) => i.classList.contains('list-group-item-primary'))).toEqual([false, true, false]);
  });
});
