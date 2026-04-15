import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ventana } from './ventana';

describe('Ventana', () => {
  let component: Ventana;
  let fixture: ComponentFixture<Ventana>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ventana],
    }).compileComponents();

    fixture = TestBed.createComponent(Ventana);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
