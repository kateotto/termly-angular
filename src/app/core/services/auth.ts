import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = signal<{ id: string; role: 'client' | 'partner' } | null>(null);

  isLoggedIn = computed(() => this.currentUser() !== null);
  user = this.currentUser.asReadonly();

  logout(): void {
    this.currentUser.set(null);
  }

  loginAsMock(role: 'client' | 'partner'): void {
    this.currentUser.set({ id: '1', role });
  }
}
