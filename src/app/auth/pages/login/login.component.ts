import { Component } from '@angular/core';
import { UserRole } from '../../../models/auth-user.model';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-login.component',
  imports: [FormsModule, NgIf, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  email = 'sahilkumar2275@gmail.com';
  password = 'Sahil@2000';
  role: UserRole = 'customer';
  errorMessage = '';

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  canSubmit(): boolean {
    return this.email.trim().length > 0 && this.password.trim().length > 0;
  }

  onSubmit(): void {
    if (!this.canSubmit()) {
      return;
    }

    const success = this.authService.login(this.email, this.password, this.role);
    if (!success) {
      this.errorMessage = 'Invalid credentials or role mismatch.';
      return;
    }

    this.errorMessage = '';
    console.log('Login successful');
    this.router.navigateByUrl(this.role === 'admin' ? '/app/analytics' : '/app/chat');
  }
}
