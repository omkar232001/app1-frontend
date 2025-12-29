import { Component } from '@angular/core';
import { Student } from '../student';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  msg: string = 'Viewers';
  stud: Student = new Student();
  a: string = '';
  b: string = '';
  addmsg() {
    this.stud.fname = this.a;
    this.stud.lname = this.b;
    this.msg = this.stud.fname + ' ' + this.stud.lname;
  }
}
