import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Usersrc } from './usersrc';

describe('Usersrc', () => {
  let component: Usersrc;
  let fixture: ComponentFixture<Usersrc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Usersrc]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Usersrc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
