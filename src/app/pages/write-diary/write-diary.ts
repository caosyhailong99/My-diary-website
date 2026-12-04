import { AfterViewInit, Component } from '@angular/core';
import { BlankPageHeader } from '../components/blank-page-header/blank-page-header';
import MediumEditor from 'medium-editor';

@Component({
  imports: [BlankPageHeader],
  selector: 'app-write-diary',
  styleUrl: './write-diary.scss',
  templateUrl: './write-diary.html',
})
export class WriteDiary implements AfterViewInit {
  editor: any;

  ngAfterViewInit() {
    this.editor = new MediumEditor('.editable', {
      placeholder: {
        text: 'Title',
        hideOnClick: true
      }
    });
  }
}
