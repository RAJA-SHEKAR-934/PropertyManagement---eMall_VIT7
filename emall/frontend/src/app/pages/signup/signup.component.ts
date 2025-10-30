import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf, NgClass } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';
import { environment } from '../../../environments/environment';

// Password matching validator
function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  if (!password || !confirmPassword) {
    return null;
  }

  return password.value === confirmPassword.value ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-signup',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NgIf,
    NgClass,
    ReactiveFormsModule,
    RouterLink,
    MatSnackBarModule
  ],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly http = inject(HttpClient);

  loading = false;
  passwordFocused = false;
  passwordVisible = false;
  confirmPasswordVisible = false;

  passwordValidation = {
    minLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false
  };

  readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]]
  }, { validators: passwordMatchValidator });

  ngOnInit(): void {
    // Subscribe to password changes for validation display
    const passwordControl = this.form.get('password');
    if (passwordControl) {
      passwordControl.valueChanges.subscribe(value => {
        this.validatePassword(value);
      });
    }
  }

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  toggleConfirmPasswordVisibility(): void {
    this.confirmPasswordVisible = !this.confirmPasswordVisible;
  }

  private validatePassword(password: string): void {
    const REGEX = {
      UPPERCASE: /[A-Z]/,
      LOWERCASE: /[a-z]/,
      NUMBER: /[0-9]/,
      SPECIAL_CHAR: /[!@#$%^&*(),.?":{}|<>]/
    };

    this.passwordValidation.minLength = password.length >= 8;
    this.passwordValidation.hasUpperCase = REGEX.UPPERCASE.test(password);
    this.passwordValidation.hasLowerCase = REGEX.LOWERCASE.test(password);
    this.passwordValidation.hasNumber = REGEX.NUMBER.test(password);
    this.passwordValidation.hasSpecialChar = REGEX.SPECIAL_CHAR.test(password);
  }

  submit(): void {
    if (this.form.invalid || this.loading) {
      this.form.markAllAsTouched();
      return;
    }

    // Check if all password validations pass
    const allPasswordValidationsPassed = Object.values(this.passwordValidation).every(v => v === true);
    if (!allPasswordValidationsPassed) {
      this.snackBar.open('Password does not meet all requirements', undefined, { duration: 3000 });
      return;
    }

    this.loading = true;
    const formValue = this.form.getRawValue();

    // Parse full name into first and last name
    const nameParts = formValue.fullName.trim().split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : nameParts[0];

    // Prepare signup request (matching Spring Boot RegisterRequest DTO)
    const signupRequest = {
      firstName: firstName,
      lastName: lastName,
      email: formValue.email,
      password: formValue.password,
      phoneNumber: null,
      organizationId: null,
      roles: ['SPACE_OWNER'] // Backend expects array that gets converted to Set
    };

    // Call Spring Boot registration endpoint
    this.http.post(`${environment.apiUrl}/api/auth/register`, signupRequest)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: () => {
          this.snackBar.open('Account created successfully! Please login.', undefined, { duration: 3000 });
          this.router.navigate(['/login']);
        },
        error: (error) => {
          const errorMessage = error.error?.message || 'Registration failed. Please try again.';
          this.snackBar.open(errorMessage, undefined, { duration: 4000 });
        }
      });
  }
}
