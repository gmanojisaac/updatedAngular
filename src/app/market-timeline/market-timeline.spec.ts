import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketTimeline } from './market-timeline';

describe('MarketTimeline', () => {
  let component: MarketTimeline;
  let fixture: ComponentFixture<MarketTimeline>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarketTimeline]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarketTimeline);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
