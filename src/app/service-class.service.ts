import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EmployeesSpring } from './employees-spring';
import { RequestBody } from './request-body';

@Injectable({
  providedIn: 'root'
})
export class ServiceClassService {
// private urigetAll='http://localhost:8081/';
// private uripost='http://localhost:8081/';
private baseUrl = environment.apiUrl;
  constructor(private http:HttpClient) { }
  getAll(): Observable<EmployeesSpring[]>{
  return this.http.get<EmployeesSpring[]>(this.baseUrl);
  }

  postAdd(req:RequestBody): Observable<EmployeesSpring>{
  return this.http.post<EmployeesSpring>(this.baseUrl,req);
  }
  
}
