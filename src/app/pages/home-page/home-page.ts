import { Component, inject } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { DiaryPostComponent } from '../components/diary-post/diary-post';

@Component({
  imports: [MatSidenavModule, MatButtonModule, DiaryPostComponent],
  selector: 'app-home-page',
  styleUrl: './home-page.scss',
  templateUrl: './home-page.html',
})
export class HomePage {
  private router = inject(Router);

  handlerClickWriteDiary() {
    this.router.navigate(['write-diary']);
  }
}
