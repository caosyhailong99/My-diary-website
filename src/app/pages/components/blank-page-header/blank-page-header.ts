import { Component, EventEmitter, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [MatButtonModule],
  selector: 'app-blank-page-header',
  styleUrl: './blank-page-header.scss',
  templateUrl: './blank-page-header.html',
})
export class BlankPageHeader {
  @Output()
  publishEmitter = new EventEmitter<void>();

  handlerClickPublishButton() {
    this.publishEmitter.emit();
  }
}
