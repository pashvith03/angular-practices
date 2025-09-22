import { Component } from '@angular/core';
import { Services } from '../../Service/services';

@Component({
  selector: 'app-spc',
  imports: [],
  templateUrl: './spc.html',
  styleUrl: './spc.css'
})
export class Spc {
constructor(public data: Services){
}
 Onincrement(){
      this.data.increment();
    }
}
