import { Component, ElementRef, EventEmitter, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Child } from '../child/child';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parent',
  imports: [FormsModule],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class Parent {
// user = [{name:"Ram",age:"20",email:"xyz@gmail.com",phone:"12345"},{name:"tej",age:"19",email:"abc@gmail.com",phone:"98765"}]
// name:string = ""
// value:string =""
// childMsg:string=''
// clicked()
// {
//   console.log(this.name);
// }
//   ButtonClick(message: any) {
//     console.log('Button was clicked! Message from child:', message);
//     // this.childMsg=message
    
  // }

  // zebra:string = '';
  // clicks(){
  //   console.log(this.zebra);
  // }
  // ButtonClick(message:any){
  //   console.log("Button clicked",message);
    
  // }
  // @ViewChild(Child) childComponent!:Child;
  // message:string = ""
  // clicked(){
    // this.childComponent.function(this.message)
  // inputValue:string="";
  // function (data:any) {
  //   this.inputValue = data
  //   console.log(data);


  // @ViewChild('VarName') VarName!:ElementRef;
  // constructor(){
  //   console.log(this.VarName);
    
  // }
  
  // ngAfterViewInit(){

  //   console.log(this.VarName);
    
  // }
  
  // @ViewChildren('VarName') VarName!:QueryList<ElementRef>

  // ngAfterViewInit(){
  //   console.log(this.VarName)
  //   for (let i = 0; i< this.VarName.length;i++){
  //     console.log(this.VarName.get(i)?.nativeElement?.innerText);
      
  //   }
  // }

  


  }
    
  
    
// }


