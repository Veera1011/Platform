import { TestBed } from '@angular/core/testing';

import { Add } from './add';

describe('Add', () => {
  let service: Add;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Add);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
