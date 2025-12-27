import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingLandsComponent } from './pending-lands.component';

describe('PendingLandsComponent', () => {
  let component: PendingLandsComponent;
  let fixture: ComponentFixture<PendingLandsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PendingLandsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingLandsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
