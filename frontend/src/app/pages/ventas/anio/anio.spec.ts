import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Anio } from './anio';

describe('Anio', () => {
  let component: Anio;
  let fixture: ComponentFixture<Anio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Anio],
    }).compileComponents();

    fixture = TestBed.createComponent(Anio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
