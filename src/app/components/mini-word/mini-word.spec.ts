import { TestBed } from '@angular/core/testing';
import { MiniWord } from './mini-word';

describe('MiniWord', () => {
  it('applique couleur, taille et police au paragraphe', async () => {
    const fixture = TestBed.createComponent(MiniWord);
    const mw = fixture.componentInstance;
    mw.color.set('#ff0000');
    mw.size.set(12);
    mw.font.set('georgia');
    await fixture.whenStable();

    const p: HTMLElement = fixture.nativeElement.querySelector('p');
    expect(p.style.color).toBe('rgb(255, 0, 0)');
    expect(p.style.fontSize).toBe('12px');
    expect(p.style.fontFamily).toBe('georgia');
  });
});
