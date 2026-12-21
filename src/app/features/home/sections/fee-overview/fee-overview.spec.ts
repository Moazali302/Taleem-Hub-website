import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeeOverview } from './fee-overview';

describe('FeeOverview', () => {
  let component: FeeOverview;
  let fixture: ComponentFixture<FeeOverview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeeOverview],
    }).compileComponents();

    fixture = TestBed.createComponent(FeeOverview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
