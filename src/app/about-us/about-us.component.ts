import { Component } from '@angular/core';
import { Employee } from '../employee';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css'],
})
export class AboutUsComponent {
  emp: Employee = new Employee();
  employees1: Employee[] = [];
  msg: string = '';
  addemp() {
    this.employees1.push({
      firstname: this.emp.firstname,
      lastname: this.emp.lastname,
      empid: this.emp.empid,
    });
    this.msg =
      this.emp.empid + ' = ' + this.emp.firstname + ' ' + this.emp.lastname;

    this.emp = new Employee();
  }

  deleteemp(index: number) {
    this.employees1.splice(index, 1);
  }
}
