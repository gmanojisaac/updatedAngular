import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NonmarketTimeline } from './nonmarket-timeline';

describe('NonmarketTimeline', () => {
  let component: NonmarketTimeline;
  let fixture: ComponentFixture<NonmarketTimeline>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NonmarketTimeline]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NonmarketTimeline);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
