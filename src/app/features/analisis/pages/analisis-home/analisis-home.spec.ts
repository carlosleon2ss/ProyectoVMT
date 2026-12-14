import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnalisisHome } from './analisis-home';

describe('AnalisisHome', () => {
  let component: AnalisisHome;
  let fixture: ComponentFixture<AnalisisHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalisisHome],
    }).compileComponents();

    fixture = TestBed.createComponent(AnalisisHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
