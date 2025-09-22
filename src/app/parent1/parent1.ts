import { Component } from '@angular/core';
import { Services } from '../Service/services';

@Component({
  selector: 'app-parent1',
  imports: [],
  templateUrl: './parent1.html',
  styleUrl: './parent1.css',
  providers:[Services]
})
export class Parent1 {
  constructor(public data: Services){
   
  }
   Onincrement(){
    this.data.increment();
    }
}
function Onincrement() {
  throw new Error('Function not implemented.');
}

