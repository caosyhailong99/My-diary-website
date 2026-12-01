import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WriteDiary } from './write-diary';

describe('WriteDiary', () => {
  let component: WriteDiary;
  let fixture: ComponentFixture<WriteDiary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WriteDiary],
    }).compileComponents();

    fixture = TestBed.createComponent(WriteDiary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
