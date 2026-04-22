import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectorFechas } from './selector-fechas';

describe('SelectorFechas', () => {
  let component: SelectorFechas;
  let fixture: ComponentFixture<SelectorFechas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectorFechas],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectorFechas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
