import { state, trigger, style, transition, animate } from '@angular/animations';
import { Component } from '@angular/core';

@Component({
  selector: 'app-animations',
  imports: [],
  templateUrl: './animations.html',
  styleUrl: './animations.css',
  animations: [
    trigger('slide', [
    state('a', style({ transform: 'translateX(-100%)' })),
    state('b', style({ transform: 'translateX(0)' })),
    transition('a <=> b', [animate('500ms ease-in')])
  ])
    ,
  trigger('Fade', [
    state('in', style({ opacity: 0 })),
    state('out', style({ opacity: 1 })),
    transition('in <=> out', [animate('500ms ease-in')])
  ]),
  trigger('Collapse',[
    state('inc',style({height: '0px'})),
    state('dec',style({height:'*',overflow:'hidden'})),
    transition('inc <=> dec', [animate('500ms ease-in')])
  ]),
  trigger('Scale',[
    state('a', style({transform: 'scale(0.5)'})),
    state('b', style({transform: 'scale(1)'})),
    transition('a <=> b', [animate('500ms ease-in')])
  ]),
  trigger('Rotate',[
    state('a',style({transform:'rotate(0deg)'})),
    state('b',style({transform:'rotate(360deg)'})),
    transition('a <=> b', [animate('500ms ease-in')])
  ]),
   trigger('Shake',[
    state('a',style({transform:'translateX(-5px)'})),
    state('b',style({transform:'translate(10px)'})),
    transition('a <=> b', [animate('500ms ease-in')])
  ]),
   trigger('Flip',[
    state('a',style({transform:'rotateY(0deg)'})),
    state('b',style({transform:'rotateY(180deg)'})),
    transition('a <=> b', [animate('500ms ease-in')])
  ]),
   trigger('Skew',[
    state('a',style({transform:'skewX(0deg)'})),
    state('b',style({transform:'skewX(20deg)'})),
    transition('a <=> b', [animate('500ms ease-in')])
  ]),
]

})
export class Animations {
  isState = false;
  toggleSlide() {
    this.isState = !this.isState
  }

}


