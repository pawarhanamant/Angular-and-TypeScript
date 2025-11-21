import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactiveModelComponent } from './reactive-model.component';

describe('ReactiveModelComponent', () => {
  let component: ReactiveModelComponent;
  let fixture: ComponentFixture<ReactiveModelComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReactiveModelComponent]
    });
    fixture = TestBed.createComponent(ReactiveModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
