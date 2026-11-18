import { Service } from '@angular/core';

@Service()
export class LoggerService {
  readonly logs: unknown[] = [];

  log(message: unknown) {
    this.logs.push(message);
    console.log(message);
  }
}
