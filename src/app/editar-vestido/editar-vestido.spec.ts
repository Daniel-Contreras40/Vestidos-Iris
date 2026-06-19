import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarVestido } from './editar-vestido';

describe('EditarVestido', () => {
  let component: EditarVestido;
  let fixture: ComponentFixture<EditarVestido>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarVestido],
    }).compileComponents();

    fixture = TestBed.createComponent(EditarVestido);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
