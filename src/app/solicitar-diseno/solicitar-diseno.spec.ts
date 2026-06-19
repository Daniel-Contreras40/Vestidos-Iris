import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolicitarDiseno } from './solicitar-diseno';

describe('SolicitarDiseno', () => {
  let component: SolicitarDiseno;
  let fixture: ComponentFixture<SolicitarDiseno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitarDiseno],
    }).compileComponents();

    fixture = TestBed.createComponent(SolicitarDiseno);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
