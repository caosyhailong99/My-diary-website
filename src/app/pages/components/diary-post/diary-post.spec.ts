import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { MatTooltip } from '@angular/material/tooltip';
import { DiaryPostComponent } from './diary-post';

describe('DiaryPostComponent', () => {
  it('renders posts when the API responds after the initial render', async () => {
    await TestBed.configureTestingModule({
      imports: [DiaryPostComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    const fixture = TestBed.createComponent(DiaryPostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('mat-card').length).toBe(0);

    const http = TestBed.inject(HttpTestingController);
    http.expectOne('http://localhost:3000/diary-post').flush([
      { id: 1, title: 'My first post', content: 'Hello World!' },
    ]);
    await fixture.whenStable();

    const card = fixture.nativeElement.querySelector('mat-card');
    expect(card?.textContent).toContain('My first post');
    expect(card?.textContent).toContain('Hello World!');
    http.verify();
  });

  it('uses rendered text rather than HTML markup in title and content tooltips', async () => {
    await TestBed.configureTestingModule({
      imports: [DiaryPostComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    const fixture = TestBed.createComponent(DiaryPostComponent);
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('http://localhost:3000/diary-post').flush([
      { id: 1, title: '<strong>Long title</strong>', content: '<p>Long <em>content</em></p>' },
    ]);
    await fixture.whenStable();

    const title = fixture.debugElement.query(By.css('mat-card-title'));
    const content = fixture.debugElement.query(By.css('.post-content'));
    expect(title.injector.get(MatTooltip).message).toBe('Long title');
    expect(content.injector.get(MatTooltip).message).toBe('Long content');
    expect(content.nativeElement.querySelector('em')?.textContent).toBe('content');

    fixture.componentInstance.diaryPosts.set([
      { id: 1, title: '<strong>Updated title</strong>', content: '<p>Updated content</p>' },
    ]);
    await fixture.whenStable();
    expect(title.injector.get(MatTooltip).message).toBe('Updated title');
    expect(content.injector.get(MatTooltip).message).toBe('Updated content');
    http.verify();
  });
});
