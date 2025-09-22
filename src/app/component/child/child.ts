import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [CommonModule],
  templateUrl: './child.html',
  styleUrl: './child.css'
})
 export class Child {
  // @Input() var: any;
  // ngOnInit() {
  //   console.log('Child component initialized with input:', this.var);
  // }
  // @Output() data = new EventEmitter();
  // clickedd(){
  //   this.data.emit("He")
  // }
  
  // @Input() cat:any;
  // ngOnInit(){
  //   console.log('Child Element shows up');
  // }
  
  // @Output() cat2 = new EventEmitter();
  // chick(){
  //   this.cat2.emit('Yuppppp')
  // }
  
  // Variable:string = "Hi";
  // function(message:any){
    
  //   this.Variable = message
  // }


}

