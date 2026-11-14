import { TestBed } from '@angular/core/testing';
import { Color } from './color';

describe('Color', () => {
  it('applique la couleur écrite puis revient à la couleur par défaut', async () => {
    const fixture = TestBed.createComponent(Color);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    const input = el.querySelector('input')!;
    const div = el.querySelector('div')!;

    input.value = 'red';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(div.style.backgroundColor).toBe('red');

    el.querySelector('button')!.click();
    await fixture.whenStable();
    expect(div.style.backgroundColor).toBe('lightgray');
    expect(input.value).toBe('');
  });
});
