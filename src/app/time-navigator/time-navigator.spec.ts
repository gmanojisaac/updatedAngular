import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeNavigator } from './time-navigator';

describe('TimeNavigator', () => {
  let component: TimeNavigator;
  let fixture: ComponentFixture<TimeNavigator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimeNavigator]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimeNavigator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
