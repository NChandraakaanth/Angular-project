import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Formslab } from './forms-lab';

describe('FormsLab', () => {
  let component: Formslab;
  let fixture: ComponentFixture<Formslab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Formslab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Formslab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
