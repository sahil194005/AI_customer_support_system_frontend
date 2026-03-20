import { Routes } from '@angular/router';
import { LoginComponent } from './auth/pages/login/login.component';
import { guestGuard } from './core/guards/guest-guard';
import { SignupComponent } from './auth/pages/signup/signup.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent, canActivate: [guestGuard] },
  { path: 'signup', component: SignupComponent, canActivate: [guestGuard] },
  // {
  //   path: 'app',
  //   component: DashboardShellComponent,
  //   canActivate: [authGuard],
  //   children: [
  //     { path: '', component: RoleHomeComponent },
  //     { path: 'chat', component: ChatContainerComponent },
  //     {
  //       path: 'analytics',
  //       component: AdminDashboardComponent,
  //       canActivate: [roleGuard],
  //       data: { role: 'admin' },
  //     },
  //     { path: 'knowledge', component: KnowledgeBasePageComponent },
  //     { path: 'tickets', component: TicketsPageComponent },
  //     { path: 'settings', component: SettingsPageComponent },
  //   ],
  // },
  // { path: 'chat', redirectTo: '/app/chat', pathMatch: 'full' },
  // { path: 'admin', redirectTo: '/app/analytics', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' },
];
