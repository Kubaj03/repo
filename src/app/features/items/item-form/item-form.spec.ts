import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ItemFormComponent } from './item-form';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';

describe('ItemFormComponent', () => {
  let component: ItemFormComponent;
  let fixture: ComponentFixture<ItemFormComponent>;

  const mockActivatedRoute = {
    params: of({}),
  };
  const mockRouter = {
    navigate: () => {},
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, ItemFormComponent],
      providers: [
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('formularz jest nieprawidłowy, gdy wszystkie pola puste', () => {
    expect(component.itemForm.valid).toBe(false);
  });

  it('pole tytuł jest wymagane', () => {
    const titleControl = component.itemForm.get('title');
    titleControl?.setValue('');
    expect(titleControl?.hasError('required')).toBe(true);
  });

  it('pole URL jest wymagane i musi być poprawnym URL', () => {
    const urlControl = component.itemForm.get('imageUrl');
    urlControl?.setValue('not-a-url');
    expect(urlControl?.hasError('pattern')).toBe(true);
    urlControl?.setValue('https://example.com/image.jpg');
    expect(urlControl?.hasError('pattern')).toBe(false);
  });
});
