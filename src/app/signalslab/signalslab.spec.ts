import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Signalslab } from './signalslab';

describe('Signalslab', () => {
  let component: Signalslab;
  let fixture: ComponentFixture<Signalslab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Signalslab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Signalslab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
