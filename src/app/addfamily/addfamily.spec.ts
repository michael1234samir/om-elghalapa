import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Addfamily } from './addfamily';

describe('Addfamily', () => {
  let component: Addfamily;
  let fixture: ComponentFixture<Addfamily>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Addfamily],
    }).compileComponents();

    fixture = TestBed.createComponent(Addfamily);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
