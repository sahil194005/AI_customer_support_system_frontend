import { Injectable } from '@angular/core';
import { UserRole } from '../../models/auth-user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  login(email: string, password: string, role: UserRole): boolean {
    const normalizedEmail = email.trim().toLowerCase();
    // const user = this.getUsers().find(
    //   item => item.email === normalizedEmail && item.password === password && item.role === role
    // );
    //
    // if (!user) {
    //   return false;
    // }
    //
    // localStorage.setItem(AUTH_ROLE_KEY, user.role);
    // localStorage.setItem(AUTH_EMAIL_KEY, user.email);
    return true;
  }

  isLoggedIn(){
    return false
  }
}
