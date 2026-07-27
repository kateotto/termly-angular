import { Injectable, signal } from '@angular/core';
import { Partner } from './partner.model';

const MOCK_PARTNERS: Partner[] = [
  {
    id: '1',
    name: 'Salon Fryzjerski Bella',
    category: 'Fryzjer',
    description: 'Strzyżenie, koloryzacja, stylizacja',
    address: 'ul. Kwiatowa 12, Warszawa',
    rating: 4.8,
    reviewsCount: 132,
    imageUrl: 'https://picsum.photos/seed/salon1/400/300',
  },
  {
    id: '2',
    name: 'Barber Shop Ostry',
    category: 'Barber',
    description: 'Strzyżenie męskie, golenie brzytwą',
    address: 'ul. Prosta 5, Warszawa',
    rating: 4.6,
    reviewsCount: 87,
    imageUrl: 'https://picsum.photos/seed/salon2/400/300',
  },
  {
    id: '3',
    name: 'Studio Paznokci Glow',
    category: 'Paznokcie',
    description: 'Manicure hybrydowy, pedicure, przedłużanie',
    address: 'ul. Słoneczna 8, Warszawa',
    rating: 4.9,
    reviewsCount: 204,
    imageUrl: 'https://picsum.photos/seed/salon3/400/300',
  },
];

@Injectable({ providedIn: 'root' })
export class PartnersService {
  private partners = signal<Partner[]>(MOCK_PARTNERS);

  getPartners() {
    return this.partners.asReadonly();
  }

  getPartnerById(id: string) {
    return this.partners().find((p) => p.id === id);
  }
}
