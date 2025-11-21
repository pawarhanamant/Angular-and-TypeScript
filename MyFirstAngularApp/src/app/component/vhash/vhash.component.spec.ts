import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VHashComponent } from './vhash.component';

describe('VHashComponent', () => {
  let component: VHashComponent;
  let fixture: ComponentFixture<VHashComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VHashComponent]
    });
    fixture = TestBed.createComponent(VHashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
