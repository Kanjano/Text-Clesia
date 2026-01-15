import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestDocument } from './request-document';

describe('RequestDocument', () => {
  let component: RequestDocument;
  let fixture: ComponentFixture<RequestDocument>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequestDocument]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RequestDocument);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
