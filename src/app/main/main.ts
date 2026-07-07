import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Services } from '../services';

@Component({
  selector: 'app-main',
  imports: [],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main implements OnInit {
  public allProducts: any;
  public allRoom: any;
  public http: any = inject(Services);

  allProduct() {
    this.http.getAllProducts().subscribe((data: any) => (this.allProducts = data));
  }

  allRooms() {
    this.http.getAllRooms().subscribe((data: any) => (this.allRoom = data));
  }

  ngOnInit(): void {
    this.allProduct();
    this.allRooms();
  }
}
