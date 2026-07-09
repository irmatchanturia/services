import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class Services {
  public http = inject(HttpClient);

  getAllProducts() {
    return this.http.get('https://hotelbooking.stepprojects.ge/api/Hotels/GetAll');
  }

  getAllRooms(id: any) {
    return this.http.get(`https://hotelbooking.stepprojects.ge/api/Hotels/GetHotel/${id}`);
  }
}
