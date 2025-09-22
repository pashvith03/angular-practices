import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Servicestate } from '../servicestate';

@Component({
  selector: 'app-comp1',
  imports: [FormsModule],
  templateUrl: './comp1.html',
  styleUrl: './comp1.css'
})
export class Comp1 {
taken=""
sendValue(){
this.data.storeValue(this.taken);
}
constructor(public data:Servicestate){
  
}
}
