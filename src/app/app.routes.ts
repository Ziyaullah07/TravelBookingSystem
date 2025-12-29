import { Routes } from '@angular/router';
import {  PackagesListComponent } from './packages/packages-list/packages-list.component';
import { HomeComponent } from './home.component/home.component';
import { PackageDetailsComponent } from './packages/package-details.component/package-details.component';
import { ContactComponent } from './contact.component/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'packages', component: PackagesListComponent },
  { path: 'packages/:id', component: PackageDetailsComponent },
  { path: 'contact', component: ContactComponent }
];
