import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home.component',
  imports: [CommonModule,RouterModule,FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
 searchText = '';
 constructor(private router: Router) {}
 
 searchPackages() {
    this.router.navigate(['/packages'], {
      queryParams: { search: this.searchText }
    });
  }
  
 sliderImages = [
    {
      src: 'assets/images/image2.jpg',
      title: 'Hajj Premium Packages',
      description: 'Experience your pilgrimage with comfort & peace.'
    },
    {
      src: 'assets/images/image3.webp',
      title: 'Umrah Special Offers',
      description: 'Affordable and luxurious packages for your holy journey.'
    }
  ];
}
