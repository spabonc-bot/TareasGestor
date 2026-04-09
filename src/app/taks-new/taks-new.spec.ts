import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaksNew } from './taks-new';

describe('TaksNew', () => {
  let component: TaksNew;
  let fixture: ComponentFixture<TaksNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaksNew],
    }).compileComponents();

    fixture = TestBed.createComponent(TaksNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
