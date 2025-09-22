import { Component } from '@angular/core';
import { Servicestate } from '../servicestate';

@Component({
  selector: 'app-comp3',
  imports: [],
  templateUrl: './comp3.html',
  styleUrl: './comp3.css'
})
export class Comp3 {
constructor(public data:Servicestate){
  
}
}
