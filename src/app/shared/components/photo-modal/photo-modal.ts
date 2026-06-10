import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Photo } from '../../../models/photo.model';
import { FavoritesService } from '../../../services/favorites.service';

@Component({
  selector: 'app-photo-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-overlay" (click)="close.emit()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <img [src]="photo.urls.regular" [alt]="photo.alt_description" />
        <div class="modal-info">
          <p><strong>Autor:</strong> {{ photo.user.name }}</p>
          <p>
            <strong>Opis:</strong> {{ photo.description || photo.alt_description || 'Brak opisu' }}
          </p>
          <button (click)="toggleFavorite()" class="favorite-btn">
            {{ isFav ? '❤️ Usuń z kolekcji' : '🤍 Zapisz w kolekcji' }}
          </button>
          <button (click)="close.emit()">Zamknij</button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.85);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
      }
      .modal-content {
        max-width: 90vw;
        max-height: 90vh;
        background: white;
        border-radius: 16px;
        padding: 1rem;
        overflow: auto;
      }
      img {
        max-width: 100%;
        max-height: 70vh;
        object-fit: contain;
      }
      .modal-info {
        margin-top: 1rem;
        text-align: center;
      }
      button {
        margin: 0.5rem;
        padding: 0.5rem 1rem;
        border: none;
        border-radius: 8px;
        cursor: pointer;
      }
      .favorite-btn {
        background: #007bff;
        color: white;
      }
      .favorite-btn:hover {
        background: #0056b3;
      }
      button:last-child {
        background: #6c757d;
        color: white;
      }
      button:last-child:hover {
        background: #5a6268;
      }
    `,
  ],
})
export class PhotoModalComponent implements OnInit {
  @Input() photo!: Photo;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Photo>();
  @Output() remove = new EventEmitter<string>();

  isFav = false;

  constructor(private favoritesService: FavoritesService) {}

  ngOnInit(): void {
    this.isFav = this.favoritesService.isFavorite(this.photo.id);
  }

  toggleFavorite(): void {
    if (this.isFav) {
      this.favoritesService.removeFromFavorites(this.photo.id);
      this.remove.emit(this.photo.id);
    } else {
      this.favoritesService.addToFavorites(this.photo);
      this.save.emit(this.photo);
    }
    this.isFav = !this.isFav;
  }
}
