import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { MainLayout } from './layout/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'partners' },
      {
        path: 'partners',
        loadComponent: () =>
          import('./features/partners/partners-list/partners-list').then((m) => m.PartnersList),
      },
      {
        path: 'partners/:id',
        loadComponent: () =>
          import('./features/partners/partner-detail/partner-detail').then((m) => m.PartnerDetail),
      },
      {
        path: 'partners/:id/reservation',
        loadComponent: () =>
          import('./features/reservation/reservation').then((m) => m.Reservation),
      },
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
      },
      {
        path: 'register',
        loadComponent: () => import('./features/auth/register/register').then((m) => m.Register),
      },
      {
        path: 'account',
        canActivate: [authGuard],
        loadComponent: () => import('./features/account/account').then((m) => m.Account),
      },
      {
        path: 'bookings',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/account/bookings-list/bookings-list').then((m) => m.BookingsList),
      },
      {
        path: 'bookings/:id',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/account/booking-detail/booking-detail').then((m) => m.BookingDetail),
      },
      {
        path: 'dashboard/bookings',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/dashboard/dashboard-bookings/dashboard-bookings').then(
            (m) => m.DashboardBookings,
          ),
      },
      {
        path: 'dashboard/services',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/dashboard/dashboard-services/dashboard-services').then(
            (m) => m.DashboardServices,
          ),
      },
      {
        path: 'dashboard/availability',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/dashboard/dashboard-availability/dashboard-availability').then(
            (m) => m.DashboardAvailability,
          ),
      },
      { path: '**', redirectTo: 'partners' },
    ],
  },
];
