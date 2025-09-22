import { Component } from '@angular/core';
import { Servicestate } from '../servicestate';

@Component({
  selector: 'app-comp2',
  imports: [],
  templateUrl: './comp2.html',
  styleUrl: './comp2.css'
})
export class Comp2 {
SubjValue:any
  constructor(public data:Servicestate){
  this.data.getStoredValue().subscribe({next:(res)=>{this.SubjValue = res}});
  }
  
}
