import { Injectable } from '@angular/core';
// import { HttpClient,HttpClientModule } from '@angular/common/http';
// import { ChangeDetectorRef } from '@angular/core';


///SERVICES:: Reusable piece of code, injecting in multiple components through dependency injection
//DI: Architectural design pattern to handle objects dynamically




@Injectable({
  providedIn: 'root'
})
export class Services {
  user={
    name:'sunil',
    age:'26',
    email :'sunil@gmail.com'
  }
  count = 0
  increment(){
    this.count++;
  }
  getCount(){
  return this.count;
  }
  
}
