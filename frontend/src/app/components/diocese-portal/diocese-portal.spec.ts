import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiocesePortal } from './diocese-portal';

describe('DiocesePortal', () => {
  let component: DiocesePortal;
  let fixture: ComponentFixture<DiocesePortal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiocesePortal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiocesePortal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
