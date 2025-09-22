import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Servicestate {
  SubjectObj = new Subject();
  storeValue(value:any){
    this.SubjectObj.next(value);
  }
  getStoredValue(){
    return this.SubjectObj;
  }
}
