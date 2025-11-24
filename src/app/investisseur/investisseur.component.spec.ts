import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvestisseurComponent } from './investisseur.component';

describe('InvestisseurComponent', () => {
  let component: InvestisseurComponent;
  let fixture: ComponentFixture<InvestisseurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InvestisseurComponent]
    });
    fixture = TestBed.createComponent(InvestisseurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
