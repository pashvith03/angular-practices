import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { DN } from './dn';
import { Services } from '../Service/services';

@Component({
  selector: 'app-directives',
  imports: [CommonModule,FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
// age = 15;
// selectedColor=''

// products:any=[{ "id": 1,
//   "titles": "Essence Mascara Lash Princess",
//   "description": "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
//   "category": "beauty",
//   "price": 9.99,
//   "discountPrice": 10.48,
//   "rating": 2.56, "brand": "Essence",
//   "images": [
//     "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp"
//       ]}, 
// { "id": 2,
//   "titles": "Football",
//   "description": "A Masterpiece of a Premimum Soccer League UCL",
//   "category": "sport",
//   "price": 10,
//   "discountPrice": 5,
//   "rating": 2.56, "brand": "Adidas",
//   "images": [
//     "https://th.bing.com/th/id/OIP.2hvNCyXoPdcsOOhEeeJ6vwHaGv?w=170&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3"
//       ]}]
// count = 0
// message = ''
// totalPrice = 0

// onIncrement(){
//   this.count ++
// }
// onDecrement(){
//   this.count --
// }
// displayMessage(){
// this.message = `you have added ${this.count} items of ${this.products.titles}`
// this.totalPrice = this.count*this.products.price
// }
// bgColor='bg-primary'


// constructor( private data:Services){
//       console.log(data.user)


// }
}




