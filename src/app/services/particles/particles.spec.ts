import { TestBed } from '@angular/core/testing';

import { ParticlesService } from './particles'; // <-- Fixed class name and path string
describe('Particles', () => {
  let service: ParticlesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ParticlesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
