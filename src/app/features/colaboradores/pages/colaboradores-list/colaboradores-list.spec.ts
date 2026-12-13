import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ColaboradoresList } from './colaboradores-list';

describe('ColaboradoresList', () => {
  let component: ColaboradoresList;
  let fixture: ComponentFixture<ColaboradoresList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColaboradoresList],
    }).compileComponents();

    fixture = TestBed.createComponent(ColaboradoresList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
