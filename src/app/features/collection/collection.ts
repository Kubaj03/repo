import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { FavoritesService } from '../../services/favorites.service';
import { Photo } from '../../models/photo.model';

@Component({
  selector: 'app-collection',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="collection-grid" *ngIf="favorites.length > 0; else empty">
      <div *ngFor="let photo of favorites" class="collection-card">
        <img [src]="photo.urls.small" [alt]="photo.alt_description" />
        <div class="card-info">
          <p>{{ photo.user.name }}</p>
          <button (click)="removeFromCollection(photo.id)">❌ Usuń</button>
        </div>
      </div>
    </div>
    <ng-template #empty>
      <div class="empty-state">Brak zapisanych zdjęć. Dodaj je z galerii.</div>
    </ng-template>
  `,
  styles: [
    `
      .collection-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        gap: 1.5rem;
        padding: 1rem;
      }
      .collection-card {
        background: white;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        transition: transform 0.2s;
      }
      .collection-card:hover {
        transform: translateY(-4px);
      }
      img {
        width: 100%;
        height: auto;
        display: block;
      }
      .card-info {
        padding: 0.75rem;
        text-align: center;
      }
      button {
        margin-top: 0.5rem;
        background: #ef4444;
        border: none;
        padding: 0.25rem 0.75rem;
        border-radius: 20px;
        color: white;
        cursor: pointer;
      }
      .empty-state {
        text-align: center;
        padding: 2rem;
        color: #666;
      }
    `,
  ],
})
export class CollectionComponent implements OnInit, OnDestroy {
  favorites: Photo[] = [];
  private subscription?: Subscription;

  constructor(private favoritesService: FavoritesService) {}

  ngOnInit(): void {
    this.subscription = this.favoritesService.favorites$.subscribe((favs) => {
      this.favorites = favs;
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  removeFromCollection(photoId: string): void {
    this.favoritesService.removeFromFavorites(photoId);
  }
}
