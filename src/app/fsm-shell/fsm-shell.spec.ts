import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FsmShell } from './fsm-shell';

describe('FsmShell', () => {
  let component: FsmShell;
  let fixture: ComponentFixture<FsmShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FsmShell]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FsmShell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
