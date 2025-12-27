import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestLandComponent } from './request-land.component';

describe('RequestLandComponent', () => {
  let component: RequestLandComponent;
  let fixture: ComponentFixture<RequestLandComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RequestLandComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestLandComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
