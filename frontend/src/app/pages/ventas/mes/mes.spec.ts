import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mes } from './mes';

describe('Mes', () => {
  let component: Mes;
  let fixture: ComponentFixture<Mes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mes],
    }).compileComponents();

    fixture = TestBed.createComponent(Mes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
