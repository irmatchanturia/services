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
  public allRoom: any[] = [];
  public http = inject(Services);

  allProduct() {
    this.http.getAllProducts().subscribe((data: any) => (this.allProducts = data));
  }

  getRooms(id: number) {
    this.http.getAllRooms(id).subscribe((data: any) => {
      this.allRoom = data.rooms;
    });
  }

  ngOnInit(): void {
    this.allProduct();

  }
}
