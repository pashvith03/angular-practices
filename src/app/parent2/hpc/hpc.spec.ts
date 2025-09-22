import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hpc } from './hpc';

describe('Hpc', () => {
  let component: Hpc;
  let fixture: ComponentFixture<Hpc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hpc]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Hpc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
