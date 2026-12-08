import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { DiaryPost } from '../../models/diary-post.model';
import { environment } from '../../../environments/environment';

@Service()
export class DiaryPostService {
  private http = inject(HttpClient);

  getPosts(): Observable<DiaryPost[]> {
    return this.http.get<DiaryPost[]>(`${environment.apiUrl}/diary-post`);
  }

  createPost(payload: { title: string; content: string }) {
    return this.http.post(`${environment.apiUrl}/diary-post`, payload);
  }
}
