import { TestBed } from '@angular/core/testing';

import { Vestido } from './vestido';

describe('Vestido', () => {
  let service: Vestido;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Vestido);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
