import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfficherLogementComponent } from './afficher-logement.component';

describe('AfficherLogementComponent', () => {
  let component: AfficherLogementComponent;
  let fixture: ComponentFixture<AfficherLogementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AfficherLogementComponent]
    });
    fixture = TestBed.createComponent(AfficherLogementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
