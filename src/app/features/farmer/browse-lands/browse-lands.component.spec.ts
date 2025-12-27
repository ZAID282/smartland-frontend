import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrowseLandsComponent } from './browse-lands.component';

describe('BrowseLandsComponent', () => {
  let component: BrowseLandsComponent;
  let fixture: ComponentFixture<BrowseLandsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BrowseLandsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BrowseLandsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
