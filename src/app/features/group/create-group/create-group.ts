import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";
interface CreateGroupDto {
  name: string;
  description?: string;
}
@Component({
  selector: 'app-create-group',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './create-group.html',
  styleUrl: './create-group.css',
})
export class CreateGroup {
 groupForm: FormGroup;
  successMessage = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.groupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['']
    });
  }

  onSubmit() {
    if (this.groupForm.invalid) {
      this.groupForm.markAllAsTouched();
      return;
    }

    const formData = this.groupForm.value;

    // 🔥 Replace with your real API
    this.http.post('https://localhost:5001/api/groups', formData)
      .subscribe({
        next: () => {
          this.successMessage = '✅ Group created successfully!';
          this.groupForm.reset();
        },
        error: () => {
          this.successMessage = '❌ Error creating group';
        }
      });
  }
}
