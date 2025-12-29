import { Component } from '@angular/core';
import { ServiceClassService } from '../service-class.service';
import { EmployeesSpring } from '../employees-spring';
import { RequestBody } from '../request-body';

@Component({
  selector: 'app-spring-boot-applicationpro',
  templateUrl: './spring-boot-applicationpro.component.html',
  styleUrls: ['./spring-boot-applicationpro.component.css']
})
export class SpringBootApplicationproComponent {
  empSpring:EmployeesSpring []=[];
    requ: RequestBody=new RequestBody();

  constructor(private se:ServiceClassService){}
  getme(){
    this.se.getAll().subscribe((data: EmployeesSpring[])=> this.empSpring = data);
  }

  postAddEmp(){
    this.se.postAdd(this.requ).subscribe(() => {
    this.requ = new RequestBody();
    this.getme() 
    });
  }
}
