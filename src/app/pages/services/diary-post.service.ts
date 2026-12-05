import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { DiaryPost } from '../../models/diary-post.model';

@Service()
export class DiaryPostService {
  private http = inject(HttpClient);

  getPosts(): Observable<DiaryPost[]> {
    return this.http.get<DiaryPost[]>('http://localhost:3000/diary-post');
  }

  createPost(payload: { title: string; content: string }) {
    return this.http.post('http://localhost:3000/diary-post', payload);
  }
}
