import { Injectable, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  private readonly key = 'auth_token';
  private readonly platformId = inject(PLATFORM_ID);

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  get(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem(this.key);
  }

  set(token: string): void {
    if (!this.isBrowser) return;
    localStorage.setItem(this.key, token);
  }

  clear(): void {
    if (!this.isBrowser) return;
    localStorage.removeItem(this.key);
  }
}
