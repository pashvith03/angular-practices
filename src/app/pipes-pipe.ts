import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pipes'
})
export class PipesPipe implements PipeTransform {

  transform(user:any[], searchText:any){
    console.log(user);
    console.log(searchText);
    console.log("pure pipe called");
    
    return user.filter(item => item.firstname.toLowerCase().includes(searchText.toLowerCase())|| item.lastname.toLowerCase().includes(searchText.toLowerCase()))
    // return user.filter(item => item.firstName.toLowerCase().includes(searchText.toLowerCase())|| item.lastName.toLowerCase().includes(searchText.toLowerCase())|| item.email.toLowerCase().includes(searchText.toLowerCase())||item.age.toString().includes(searchText));
    
    
    
  }

}
