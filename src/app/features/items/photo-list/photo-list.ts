import { Component, OnInit, HostListener, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UnsplashService } from '../../../services/unsplash';
import { FavoritesService } from '../../../services/favorites.service';
import { Photo } from '../../../models/photo.model';
import { PhotoModalComponent } from '../../../shared/components/photo-modal/photo-modal';

@Component({
  selector: 'app-photo-list',
  standalone: true,
  imports: [CommonModule, PhotoModalComponent],
  templateUrl: './photo-list.html',
  styleUrls: ['./photo-list.scss'],
})
export class PhotoListComponent implements OnInit {
  photos: Photo[] = [];
  loading = false;
  errorMessage: string | null = null;
  page = 1;
  perPage = 20;
  selectedPhoto: Photo | null = null;

  constructor(
    private unsplashService: UnsplashService,
    private favoritesService: FavoritesService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadPhotos();
  }

  loadPhotos(): void {
    this.loading = true;
    this.errorMessage = null;
    this.unsplashService.getPhotos(this.page, this.perPage).subscribe({
      next: (data: Photo[]) => {
        this.photos = [...this.photos, ...data];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Nie udało się załadować zdjęć.';
        this.loading = false;
      },
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (this.loading) return;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (scrollTop + windowHeight >= documentHeight - 100) {
      this.page++;
      this.loadPhotos();
    }
  }

  openModal(photo: Photo): void {
    this.selectedPhoto = photo;
  }

  closeModal(): void {
    this.selectedPhoto = null;
  }

  addToFavorites(photo: Photo): void {
    this.favoritesService.addToFavorites(photo);
  }
}
