import { AfterViewInit, Component, inject } from '@angular/core';
import { BlankPageHeader } from '../components/blank-page-header/blank-page-header';
import MediumEditor from 'medium-editor';
import { DiaryPostService } from '../services/diary-post.service';
import { Router } from '@angular/router';

@Component({
  imports: [BlankPageHeader],
  selector: 'app-write-diary',
  styleUrl: './write-diary.scss',
  templateUrl: './write-diary.html',
})
export class WriteDiary implements AfterViewInit {
  private diaryPostService = inject(DiaryPostService);
  private router = inject(Router);

  titleEditor: any;
  contentEditor: any;

  ngAfterViewInit() {
    this.titleEditor = new MediumEditor('.title-editor', {
      placeholder: {
        text: 'Title',
        hideOnClick: true
      }
    });
    this.contentEditor = new MediumEditor('.content-editor', {
      placeholder: {
        text: 'Tell your story...',
        hideOnClick: true
      }
    });
  }

  handlerPublishPost() {
    const payload = {
      title: this.titleEditor.getContent(),
      content: this.contentEditor.getContent()
    };
    this.diaryPostService.createPost(payload).subscribe({
      next: () => {
        console.log('Post created successfully');
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error('Error creating post', err);
      }
    });
  }
}
