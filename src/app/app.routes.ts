import { Routes } from '@angular/router';
import { PhotoListComponent } from './features/items/photo-list/photo-list';
import { PhotoDetailsComponent } from './features/items/photo-details/photo-details';
import { ItemFormComponent } from './features/items/item-form/item-form';
import { CollectionComponent } from './features/collection/collection';

export const routes: Routes = [
  { path: 'dashboard', component: PhotoListComponent },
  { path: 'items', component: PhotoListComponent },
  { path: 'items/new', component: ItemFormComponent },
  { path: 'items/:id', component: PhotoDetailsComponent },
  { path: 'items/:id/edit', component: ItemFormComponent },
  { path: 'collection', component: CollectionComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' },
];
