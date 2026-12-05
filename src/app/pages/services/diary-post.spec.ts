import { TestBed } from '@angular/core/testing';
import { DiaryPost } from './diary-post.service';

describe('DiaryPost', () => {
  let service: DiaryPost;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DiaryPost);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
