import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageVehicles } from './manage-vehicles';

describe('ManageVehicles', () => {
  let component: ManageVehicles;
  let fixture: ComponentFixture<ManageVehicles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageVehicles]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageVehicles);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
