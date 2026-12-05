import { Component, inject, OnInit, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DiaryPostService } from '../../services/diary-post.service';
import { DiaryPost } from '../../../models/diary-post.model';

@Component({
  imports: [MatCardModule, MatTooltipModule],
  selector: 'app-diary-post',
  styleUrls: ['./diary-post.scss'],
  templateUrl: './diary-post.html',
})
export class DiaryPostComponent implements OnInit {
  private diaryPostService = inject(DiaryPostService);

  diaryPosts = signal<DiaryPost[]>([]);

  ngOnInit() {
    this.diaryPostService.getPosts().subscribe(posts => {
      this.diaryPosts.set(posts);
    });
  }
}
