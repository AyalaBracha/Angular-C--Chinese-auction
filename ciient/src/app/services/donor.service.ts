import { inject,Injectable, numberAttribute } from '@angular/core';
import { Donor } from '../models/donor.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'
@Injectable({
  providedIn: 'root'
})
export class DonorService {
BASE_URL='https://localhost:44382/api/Donor'

 http:HttpClient=inject(HttpClient);
  constructor() { }
  donor!:Donor
  get():Observable<Donor[]>{
    return this.http.get<Donor[]>(this.BASE_URL);
  }
  
  add(donor:Donor):Observable<Donor[]>{
    return this.http.post<Donor[]>(this.BASE_URL,donor); 
  }
  delete(id:number):Observable<Donor[]>{
  
    return this.http.delete<Donor[]>(this.BASE_URL+'/'+id); 
 
  }
  getById(id:number):Observable<Donor>{
   
    return this.http.get<Donor>(this.BASE_URL+'/'+id);
  }
  update(donor:Donor):Observable<Donor[]>{
   return this.http.put<Donor[]>(this.BASE_URL+'/'+donor.id,donor);
}
}

