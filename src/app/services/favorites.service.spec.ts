import { TestBed } from '@angular/core/testing';
import { FavoritesService } from './favorites.service';
import { Photo } from '../models/photo.model';

describe('FavoritesService', () => {
  let service: FavoritesService;
  const mockPhoto: Photo = {
    id: 'test1',
    urls: { small: 'x', regular: 'x', full: 'x', thumb: 'x' },
    user: { name: 'Tester', username: 't' },
    alt_description: 'test',
    description: null,
    width: 100,
    height: 100,
    likes: 0,
    created_at: '2024-01-01',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FavoritesService);
    localStorage.clear();
  });

  it('powinien dodać zdjęcie do ulubionych', () => {
    service.addToFavorites(mockPhoto);
    const favs = service.getFavorites();
    expect(favs.length).toBe(1);
    expect(favs[0].id).toBe('test1');
  });

  it('powinien usunąć zdjęcie z ulubionych', () => {
    service.addToFavorites(mockPhoto);
    service.removeFromFavorites('test1');
    const favs = service.getFavorites();
    expect(favs.length).toBe(0);
  });
});
