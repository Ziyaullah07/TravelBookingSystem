import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PackageService } from '../package.service';

@Component({
  standalone: true,
  selector: 'app-package-details',
  imports: [CommonModule],
  templateUrl: './package-details.component.html',
  styleUrl: './package-details.component.css'
})
export class PackageDetailsComponent {

  package: any;

  constructor(private route: ActivatedRoute, private service: PackageService) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.package = this.service.getPackages().find(p => p.packageId === id);
  }
}
