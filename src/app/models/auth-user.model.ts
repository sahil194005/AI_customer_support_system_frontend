export interface AuthUser {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export type UserRole = 'admin' | 'customer';
