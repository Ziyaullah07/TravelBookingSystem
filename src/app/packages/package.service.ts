import { Injectable } from '@angular/core';
import { Package } from './package.model';

@Injectable({
  providedIn: 'root'
})
export class PackageService {

  constructor() {}

  getPackages(): Package[] {
    return [
      {
        packageId: 1,
        packageName: 'Umrah Silver Package',
        packageType: 'Umrah',
        duration: '7 Days',
        pricePerPerson: 45000,
        description: 'Economy package with comfortable hotels & transport.',
        imageUrl: 'assets/images/image2.jpg'
      },
      {
        packageId: 2,
        packageName: 'Hajj Premium Package',
        packageType: 'Hajj',
        duration: '15 Days',
        pricePerPerson: 125000,
        description: 'Premium package with 5-star rooms & private bus.',
        imageUrl: 'assets/images/image3.webp'
      },
      {
        packageId: 3,
        packageName: 'Umrah Gold Package',
        packageType: 'Umrah',
        duration: '15 Days',
        pricePerPerson: 100000,
        description: 'Gold package with 5-star rooms & private bus.',
        imageUrl: 'assets/images/image3.webp'
      }
    ];
  }
}
