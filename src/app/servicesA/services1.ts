import { Injectable } from '@angular/core';
import { HttpClient,HttpClientModule } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
  
})
export class Services1 {
  

  userId:any;
  url='http://localhost:4000/Users';
  constructor(public http: HttpClient) {
  
  }
  
  newuser( user:any) :Observable <any>{
    return this.http.post(this.url,user)
  }
  getAllUsers():Observable<any>{
    return this.http.get(this.url)
  }
  
  
}