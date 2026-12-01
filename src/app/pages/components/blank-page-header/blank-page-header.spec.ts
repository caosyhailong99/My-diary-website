import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BlankPageHeader } from './blank-page-header';

describe('BlankPageHeader', () => {
  let component: BlankPageHeader;
  let fixture: ComponentFixture<BlankPageHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlankPageHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(BlankPageHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
