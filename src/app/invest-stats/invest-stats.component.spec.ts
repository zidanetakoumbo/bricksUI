import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvestStatsComponent } from './invest-stats.component';

describe('InvestStatsComponent', () => {
  let component: InvestStatsComponent;
  let fixture: ComponentFixture<InvestStatsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InvestStatsComponent]
    });
    fixture = TestBed.createComponent(InvestStatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
