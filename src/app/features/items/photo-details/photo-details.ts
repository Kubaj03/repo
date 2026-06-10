import { Component } from '@angular/core';

@Component({
  selector: 'app-photo-details',
  standalone: true,
  template: '<h2>Szczegóły zdjęcia (ID: {{ id }})</h2>',
  styleUrls: ['./photo-details.scss'],
})
export class PhotoDetailsComponent {
  id: string | null = null;
  constructor() {}
}
