import { Directive, ElementRef, HostListener, Input, Renderer2, HostBinding } from '@angular/core';

@Directive({
  selector: '[appDN]'
})
export class DN {
  @Input() Variable = ""
  @Input() ColorVariable = ""
  
  
  constructor(public ER:ElementRef, public renderer : Renderer2) {
    // console.log('called DN');
    // console.log(ER);
    // ER.nativeElement.style.backgroundColor = "green";
    // ER.nativeElement.style.borderColor = "beige";
    // ER.nativeElement.style.borderStyle = 'Solid';
    // ER.nativeElement.style.borderWidth = '3px';
    // ER.nativeElement.style.height = '150px';
    // ER.nativeElement.style.width = '150px'
    // ER.nativeElement.style.color = "#ffffff"
   }

   ngOnInit(){
    // this.ER.nativeElement.style.backgroundColor = this.Variable ;
    // this.ER.nativeElement.style.color = this.ColorVariable;
    // this.renderer.setStyle(this.ER.nativeElement, 'backgroundColor', this.Variable )   //(to modify elements safely or to prevent from xss)
  }
  @HostListener('mouseenter') onClick(){
    this.renderer.setStyle(this.ER.nativeElement, 'backgroundColor', this.Variable)
}
// @HostListener('mouseout') Rem(){
//   this.renderer.removeStyle(this.ER.nativeElement, 'backgroundColor')   //(Host_Listener VS Host Binding)(IMP) (@ => Decorator)
// }


@HostBinding('style.backgroundColor') x='blue'


}
