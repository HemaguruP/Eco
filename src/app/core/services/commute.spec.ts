import { TestBed } from '@angular/core/testing';

import { Commute } from './commute';

describe('Commute', () => {
  let service: Commute;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Commute);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
