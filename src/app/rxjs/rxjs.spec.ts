import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rxjslab } from './rxjs';

describe('Rxjs', () => {
  let component: Rxjslab;
  let fixture: ComponentFixture<Rxjslab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rxjslab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rxjslab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
