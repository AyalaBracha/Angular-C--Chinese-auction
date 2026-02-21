// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class GiftUserService {

//   constructor() { }
// }
import { inject,Injectable, numberAttribute } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'
import { User } from '../models/user.model';
import { GiftCart } from '../models/giftCart.model';
import { Gift } from '../models/gift.model';
@Injectable({
  providedIn: 'root'
})
export class GiftUserService {
BASE_URL='https://localhost:44382/api/GiftUser'


  constructor(private http: HttpClient) { }
  pay(gift:GiftCart[],userId:Number){
    return this.http.post(this.BASE_URL+'/'+userId,gift); 
  }
  lattory(id:Number):Observable<User>{
    return this.http.get<User>(this.BASE_URL+'/'+id);
  }
  lattoryGifts():Observable<Gift>{
    return this.http.get<Gift>(this.BASE_URL);
  }
}
