import { TestBed } from '@angular/core/testing';

import { Servicestate } from './servicestate';

describe('Servicestate', () => {
  let service: Servicestate;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Servicestate);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
