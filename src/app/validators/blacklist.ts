import { SchemaPath, validate } from '@angular/forms/signals';

export function notBlacklisted(path: SchemaPath<string>, blacklist: string[], message: string) {
  validate(path, ({ value }) =>
    blacklist.includes(value().trim().toLowerCase()) ? { kind: 'blacklisted', message } : null,
  );
}
