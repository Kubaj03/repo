import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Photo } from '../models/photo.model';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private storageKey = 'favorites';
  private favoritesSubject = new BehaviorSubject<Photo[]>([]);
  public favorites$ = this.favoritesSubject.asObservable();

  constructor() {
    this.loadFavorites();
  }

  private loadFavorites(): void {
    const stored = localStorage.getItem(this.storageKey);
    const favorites = stored ? JSON.parse(stored) : [];
    this.favoritesSubject.next(favorites);
  }

  private saveFavorites(favorites: Photo[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(favorites));
    this.favoritesSubject.next(favorites);
  }

  getFavorites(): Photo[] {
    return this.favoritesSubject.value;
  }

  addToFavorites(photo: Photo): void {
    const favorites = this.getFavorites();
    if (!favorites.some((fav) => fav.id === photo.id)) {
      favorites.push(photo);
      this.saveFavorites(favorites);
    }
  }

  removeFromFavorites(photoId: string): void {
    const favorites = this.getFavorites().filter((photo) => photo.id !== photoId);
    this.saveFavorites(favorites);
  }

  isFavorite(photoId: string): boolean {
    return this.getFavorites().some((photo) => photo.id === photoId);
  }
}
