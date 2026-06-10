import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritesService } from '../../../services/favorites.service';
import { Photo } from '../../../models/photo.model';

@Component({
  selector: 'app-photo-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './photo-card.html',
  styleUrls: ['./photo-card.scss'],
})
export class PhotoCardComponent {
  @Input() photo!: Photo;
  @Output() liked = new EventEmitter<Photo>();
  showDetails = false;

  constructor(private favoritesService: FavoritesService) {}

  toggleDetails() {
    this.showDetails = !this.showDetails;
  }

  likePhoto() {
    this.liked.emit(this.photo);
  }

  isFavorite(): boolean {
    return this.favoritesService.isFavorite(this.photo.id);
  }

  toggleFavorite(): void {
    if (this.isFavorite()) {
      this.favoritesService.removeFromFavorites(this.photo.id);
    } else {
      this.favoritesService.addToFavorites(this.photo);
    }
  }
}
