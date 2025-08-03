import { TestBed } from '@angular/core/testing';

import { TestsystemService } from './testsystem.service';

describe('TestsystemService', () => {
  let service: TestsystemService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TestsystemService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
