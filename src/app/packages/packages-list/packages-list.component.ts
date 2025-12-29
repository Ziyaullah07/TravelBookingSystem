import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';

import { PackageService } from '../package.service';
import { Package } from '../package.model';

@Component({
  selector: 'app-packages-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './packages-list.component.html',
  styleUrl: './packages-list.component.css'
})
export class PackagesListComponent implements OnInit {

  packages: Package[] = [];
  filteredPackages: Package[] = [];
  searchText = '';

  // constructor(private packageService: PackageService) {}
  constructor(
    private packageService: PackageService,
    private route: ActivatedRoute
  ) {}
  ngOnInit(): void {
    this.packages = this.packageService.getPackages();
    // this.filteredPackages = this.packages;

    // 🔥 Read search text from URL
    this.route.queryParams.subscribe(params => {
      this.searchText = params['search'] || '';
      this.filterPackages();
    });
  }

  filterPackages() {
    const text = this.searchText.toLowerCase();

    this.filteredPackages = this.packages.filter(pkg =>
      pkg.packageName.toLowerCase().includes(text) ||
      pkg.packageType.toLowerCase().includes(text) ||
      pkg.duration.toLowerCase().includes(text) ||
      pkg.description.toLowerCase().includes(text)
    );
  }
}
