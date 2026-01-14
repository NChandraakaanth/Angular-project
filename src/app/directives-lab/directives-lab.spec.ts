import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectivesLab } from './directives-lab';

describe('DirectivesLab', () => {
  let component: DirectivesLab;
  let fixture: ComponentFixture<DirectivesLab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirectivesLab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DirectivesLab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
