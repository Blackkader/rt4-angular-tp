import { Component, signal } from '@angular/core';

const DEFAULT_COLOR = 'lightgray';

@Component({
  selector: 'app-color',
  template: `
    <h2>Color</h2>
    <div class="p-5 mb-3 border rounded" [style.backgroundColor]="color()"></div>
    <label for="color-input" class="form-label">Écris une couleur (red, #00ff00, ...)</label>
    <input
      #colorInput
      id="color-input"
      type="text"
      class="form-control mb-3"
      (input)="color.set(colorInput.value || defaultColor)"
    />
    <button type="button" (click)="colorInput.value = ''; reset()" class="btn btn-secondary">
      Couleur par défaut
    </button>
  `,
})
export class Color {
  readonly defaultColor = DEFAULT_COLOR;
  color = signal(DEFAULT_COLOR);

  reset() {
    this.color.set(DEFAULT_COLOR);
  }
}
