import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TecnologiasList } from './tecnologias-list';

describe('TecnologiasList', () => {
  let component: TecnologiasList;
  let fixture: ComponentFixture<TecnologiasList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TecnologiasList],
    }).compileComponents();

    fixture = TestBed.createComponent(TecnologiasList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
