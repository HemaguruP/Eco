import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
 providedIn:'root'
})
export class Auth {

 apiUrl = 'https://localhost:5001/api/auth';

 constructor(private http:HttpClient){}

 register(data:any){
   return this.http.post(`${this.apiUrl}/register`, data);
 }

 login(data:any){
   return this.http.post(`${this.apiUrl}/login`, data);
 }
}