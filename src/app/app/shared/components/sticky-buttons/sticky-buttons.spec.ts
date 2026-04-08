import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StickyButtons } from './sticky-buttons';

describe('StickyButtons', () => {
  let component: StickyButtons;
  let fixture: ComponentFixture<StickyButtons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StickyButtons]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StickyButtons);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
