import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Calles } from './calles';

describe('Calles', () => {
  let component: Calles;
  let fixture: ComponentFixture<Calles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Calles],
    }).compileComponents();

    fixture = TestBed.createComponent(Calles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
