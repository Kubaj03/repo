import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomItemsService } from '../../../services/custom-items.service';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './item-form.html',
  styleUrls: ['./item-form.scss'],
})
export class ItemFormComponent implements OnInit {
  itemForm: FormGroup;
  isEditMode = false;
  itemId: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private itemsService: CustomItemsService,
  ) {
    this.itemForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', Validators.required],
      imageUrl: ['', [Validators.required, Validators.pattern('https?://.+')]],
      year: ['', [Validators.required, Validators.min(1900), Validators.max(2025)]],
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const id = params['id'];
      if (id) {
        this.isEditMode = true;
        this.itemId = id;
        const item = this.itemsService.getItemById(id);
        if (item) this.itemForm.patchValue(item);
      }
    });
  }

  onSubmit(): void {
    if (this.itemForm.invalid) return;
    alert('Funkcja dodawania własnych zdjęć będzie dostępna w przyszłości.');
    console.log('Dane formularza:', this.itemForm.value);
    // this.router.navigate(['/items']);
  }
}
