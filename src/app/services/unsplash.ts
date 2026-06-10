import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Photo } from '../models/photo.model';
import { UNSPLASH_ACCESS_KEY, UNSPLASH_API_URL } from '../constants';

@Injectable({
  providedIn: 'root',
})
export class UnsplashService {
  private accessKey = UNSPLASH_ACCESS_KEY;
  private apiUrl = UNSPLASH_API_URL;

  constructor(private http: HttpClient) {}

  getPhotos(page: number = 1, perPage: number = 20): Observable<Photo[]> {
    return this.http.get<Photo[]>(`${this.apiUrl}/photos`, {
      headers: { Authorization: `Client-ID ${this.accessKey}` },
      params: { page, per_page: perPage },
    });
  }

  getPhotoById(id: string): Observable<Photo> {
    return this.http.get<Photo>(`${this.apiUrl}/photos/${id}`, {
      headers: { Authorization: `Client-ID ${this.accessKey}` },
    });
  }
}
