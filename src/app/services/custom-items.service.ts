import { Injectable } from '@angular/core';

export interface CustomItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  year: number;
}

@Injectable({ providedIn: 'root' })
export class CustomItemsService {
  private storageKey = 'custom_items';

  getItems(): CustomItem[] {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : [];
  }

  getItemById(id: string): CustomItem | undefined {
    return this.getItems().find((item) => item.id === id);
  }

  addItem(item: Omit<CustomItem, 'id'>): void {
    const items = this.getItems();
    const newId = Date.now().toString();
    items.push({ ...item, id: newId });
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  updateItem(id: string, updated: Partial<CustomItem>): void {
    const items = this.getItems();
    const index = items.findIndex((item) => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updated };
      localStorage.setItem(this.storageKey, JSON.stringify(items));
    }
  }
}
