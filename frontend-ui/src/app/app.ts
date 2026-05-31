import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true, // <-- This is what caused the red line earlier!
  imports: [CommonModule, ReactiveFormsModule], // <-- Imports go directly here now
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class AppComponent {
  predictForm: FormGroup;
  predictedStrength: number | null = null;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
  ) {
    this.predictForm = this.fb.group({
      cement: [540.0, Validators.required],
      slag: [0.0, Validators.required],
      flyash: [0.0, Validators.required],
      water: [162.0, Validators.required],
      superplasticizer: [2.5, Validators.required],
      coarseaggregate: [1040.0, Validators.required],
      fineaggregate: [676.0, Validators.required],
      age: [28, Validators.required],
    });
  }

  onSubmit() {
    if (this.predictForm.valid) {
      this.http
        .post<any>('http://localhost:8080/api/predict-strength', this.predictForm.value)
        .subscribe({
          next: (response) => {
            if (response.status === 'success') {
              this.predictedStrength = response.predicted_csMPa;
              this.errorMessage = '';
              this.cdr.detectChanges();
            } else {
              this.errorMessage = 'Backend returned an error state.';
              this.cdr.detectChanges();
            }
          },
          error: (error) => {
            console.error('API Error:', error);
            this.errorMessage = 'Failed to connect. Is Spring Boot running on port 8080?';
            this.predictedStrength = null;
            this.cdr.detectChanges();
          },
        });
    }
  }
}
