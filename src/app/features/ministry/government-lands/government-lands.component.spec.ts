import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GovernmentLandsComponent } from './government-lands.component';

describe('GovernmentLandsComponent', () => {
  let component: GovernmentLandsComponent;
  let fixture: ComponentFixture<GovernmentLandsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GovernmentLandsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GovernmentLandsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
