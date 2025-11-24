import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeLogementComponent } from './liste-logement.component';

describe('ListeLogementComponent', () => {
  let component: ListeLogementComponent;
  let fixture: ComponentFixture<ListeLogementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListeLogementComponent]
    });
    fixture = TestBed.createComponent(ListeLogementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
