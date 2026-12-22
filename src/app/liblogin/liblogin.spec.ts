import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Liblogin } from './liblogin';

describe('Liblogin', () => {
  let component: Liblogin;
  let fixture: ComponentFixture<Liblogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Liblogin],
    }).compileComponents();

    fixture = TestBed.createComponent(Liblogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
