import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EstablecerPassword } from './establecer-password';

describe('EstablecerPassword', () => {
  let component: EstablecerPassword;
  let fixture: ComponentFixture<EstablecerPassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstablecerPassword],
    }).compileComponents();

    fixture = TestBed.createComponent(EstablecerPassword);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
