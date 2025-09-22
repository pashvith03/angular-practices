import { Component} from '@angular/core';
import { User } from './user/user';
import { Comp1 } from './comp1/comp1';
import { Comp2 } from './comp2/comp2';
import { Comp3 } from './comp3/comp3';
import { Animations } from './animations/animations';

@Component({
  selector: 'app-root',
  imports: [Animations],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('My APP');/
  title = 'Angular'
}
