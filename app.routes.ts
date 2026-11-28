import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { AuthService, UserRole } from './services/auth.service';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const user = authService.currentUser();

    if (!user) {
      return router.createUrlTree(['/login']);
    }

    if (!allowedRoles.includes(user.role)) {
      authService.redirectByRole(user.role);
      return false;
    }

    return true;
  };
};

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/landing/landing.component').then((m) => m.LandingComponent)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/auth/login/login.component').then((m) => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/auth/register/register.component').then((m) => m.RegisterComponent)
  },
  {
    path: 'dashboard/applicant',
    canActivate: [roleGuard(['APPLICANT'])],
    loadComponent: () =>
      import('./pages/dashboards/applicant-dashboard/applicant-dashboard.component').then(
        (m) => m.ApplicantDashboardComponent
      )
  },
  {
    path: 'dashboard/underwriter',
    canActivate: [roleGuard(['UNDERWRITER'])],
    loadComponent: () =>
      import('./pages/dashboards/underwriter-dashboard/underwriter-dashboard.component').then(
        (m) => m.UnderwriterDashboardComponent
      )
  },
  {
    path: 'dashboard/admin',
    canActivate: [roleGuard(['ADMIN'])],
    loadComponent: () =>
      import('./pages/dashboards/admin-dashboard/admin-dashboard.component').then(
        (m) => m.AdminDashboardComponent
      )
  },
  {
    path: '**',
    redirectTo: ''
  }
];