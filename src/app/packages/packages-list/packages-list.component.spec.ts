import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackagesListComponent } from './packages-list.component';

describe('PackagesList', () => {
  let component: PackagesListComponent;
  let fixture: ComponentFixture<PackagesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackagesListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PackagesListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
