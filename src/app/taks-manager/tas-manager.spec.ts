import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasManager } from './tas-manager';

describe('TasManager', () => {
  let component: TasManager;
  let fixture: ComponentFixture<TasManager>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasManager],
    }).compileComponents();

    fixture = TestBed.createComponent(TasManager);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
