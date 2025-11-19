import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipamientoGamer } from './equipamiento-gamer';

describe('EquipamientoGamer', () => {
  let component: EquipamientoGamer;
  let fixture: ComponentFixture<EquipamientoGamer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EquipamientoGamer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquipamientoGamer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
