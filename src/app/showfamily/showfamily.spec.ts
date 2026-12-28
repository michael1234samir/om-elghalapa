import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Showfamily } from './showfamily';

describe('Showfamily', () => {
  let component: Showfamily;
  let fixture: ComponentFixture<Showfamily>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Showfamily],
    }).compileComponents();

    fixture = TestBed.createComponent(Showfamily);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
