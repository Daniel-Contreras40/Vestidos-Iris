import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearVestido } from './crear-vestido';

describe('CrearVestido', () => {
  let component: CrearVestido;
  let fixture: ComponentFixture<CrearVestido>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearVestido],
    }).compileComponents();

    fixture = TestBed.createComponent(CrearVestido);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
