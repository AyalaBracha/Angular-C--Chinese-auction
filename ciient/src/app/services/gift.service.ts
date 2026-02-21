import { inject,Injectable, numberAttribute, signal } from '@angular/core';
import { Gift } from '../models/gift.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'
@Injectable({
  providedIn: 'root'
})
export class GiftService {
  // flag1 = signal(true);


  

  // getFlag1(){
  //   return this.flag1();
  // }

  // setFlag1(f: boolean){
  //   this.flag1.set(f);
  // }



BASE_URL='https://localhost:44382/api/Gift'

 http:HttpClient=inject(HttpClient);
  constructor() { }
  gift!:Gift
  get():Observable<Gift[]>{
    return this.http.get<Gift[]>(this.BASE_URL);
  }
  
  add(gift:Gift):Observable<Gift[]>{
    return this.http.post<Gift[]>(this.BASE_URL,gift); 
  }
  delete(id:number):Observable<Gift[]>{
  
    return this.http.delete<Gift[]>(this.BASE_URL+'/'+id); 
 
  }
  getById(id:number):Observable<Gift>{
   
    return this.http.get<Gift>(this.BASE_URL+'/'+id);
  }
  update(gift:Gift):Observable<Gift[]>{
   return this.http.put<Gift[]>(this.BASE_URL+'/'+gift.id,gift);
}
}
