import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanCarreraList } from './plan-carrera-list';

describe('PlanCarreraList', () => {
  let component: PlanCarreraList;
  let fixture: ComponentFixture<PlanCarreraList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanCarreraList],
    }).compileComponents();

    fixture = TestBed.createComponent(PlanCarreraList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
