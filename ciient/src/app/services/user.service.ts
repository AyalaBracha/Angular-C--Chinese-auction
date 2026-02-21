// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class UserService {

//   constructor() { }
// }
import { inject,Injectable, numberAttribute } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'
import { User } from '../models/user.model';
@Injectable({
  providedIn: 'root'
})
export class UserService {
BASE_URL='https://localhost:44382/api/Users'


  constructor(private http: HttpClient) { }
  user!:User
  // get():Observable<User[]>{
  //   return this.http.get<User[]>(this.BASE_URL);
  // }
  
  // login(email:string,password:string):Observable<User[]>{
  //   return this.http.post<User[]>(this.BASE_URL+'/'+email,password); 
  // }
  register(user:User):Observable<Number>{
    return this.http.post<Number>(this.BASE_URL,user); 
  }
  manager(manager:string[]){
    return this.http.post(this.BASE_URL+"/manager",manager); 
  }
}

