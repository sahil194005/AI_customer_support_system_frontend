import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserRole } from '../../../models/auth-user.model';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup.component',
  imports: [FormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  role: UserRole = 'customer';
  message = '';
  success = false;

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  canSubmit(): boolean {
    return Boolean(
      this.name.trim() && this.email.trim() && this.password.trim() && this.confirmPassword.trim(),
    );
  }

  onSubmit(): void {
    if (!this.canSubmit()) {
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.success = false;
      this.message = 'Passwords do not match.';
      return;
    }

    const response = this.authService.signup({
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role,
    });

    this.success = response.success;
    this.message = response.message;

    if (response.success) {
      setTimeout(() => this.router.navigateByUrl('/login'), 600);
    }
  }
}
