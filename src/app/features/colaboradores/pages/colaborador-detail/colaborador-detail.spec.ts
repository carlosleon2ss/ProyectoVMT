import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ColaboradorDetail } from './colaborador-detail';

describe('ColaboradorDetail', () => {
  let component: ColaboradorDetail;
  let fixture: ComponentFixture<ColaboradorDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColaboradorDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(ColaboradorDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
