import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatePlayground } from './state-playground';

describe('StatePlayground', () => {
  let component: StatePlayground;
  let fixture: ComponentFixture<StatePlayground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatePlayground]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StatePlayground);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
