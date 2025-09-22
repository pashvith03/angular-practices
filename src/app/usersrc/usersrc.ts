import { Component } from '@angular/core';
import { Services1 } from '../servicesA/services1';

@Component({
  selector: 'app-usersrc',
  imports: [],
  templateUrl: './usersrc.html',
  styleUrl: './usersrc.css',
  providers:[Services1]
})
export class Usersrc {
  constructor(public data:Services1){
    
  }

}
