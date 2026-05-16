import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BarraHeramientas } from './barra-heramientas';

describe('BarraHeramientas', () => {
  let component: BarraHeramientas;
  let fixture: ComponentFixture<BarraHeramientas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarraHeramientas],
    }).compileComponents();

    fixture = TestBed.createComponent(BarraHeramientas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
