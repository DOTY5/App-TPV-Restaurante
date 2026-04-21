import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dia } from './dia';

describe('Dia', () => {
  let component: Dia;
  let fixture: ComponentFixture<Dia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dia],
    }).compileComponents();

    fixture = TestBed.createComponent(Dia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
