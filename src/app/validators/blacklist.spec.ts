import { Injector, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form } from '@angular/forms/signals';
import { notBlacklisted } from './blacklist';

describe('notBlacklisted', () => {
  function emailField(value: string) {
    const model = signal({ email: value });
    const f = form(model, (p) => notBlacklisted(p.email, ['spam@spam.com'], 'blacklisté'), {
      injector: TestBed.inject(Injector),
    });
    return f.email();
  }

  it('refuse un email blacklisté, sans tenir compte de la casse', () => {
    expect(emailField(' Spam@Spam.com ').errors()).toEqual([
      expect.objectContaining({ kind: 'blacklisted', message: 'blacklisté' }),
    ]);
  });

  it('accepte un autre email', () => {
    expect(emailField('ok@insat.tn').valid()).toBe(true);
  });
});
