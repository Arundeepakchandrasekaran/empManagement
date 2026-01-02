import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.loggedIn.asObservable();
  private readonly baseUrl:any = 'https://my-json-server-rtt0.onrender.com/employees'  

  constructor(private  _http:HttpClient) { }


  login(username: string, password: string): boolean {
    // MOCK credentials
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('token', 'dummy-jwt-token');
      this.loggedIn.next(true);
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem('token');
    this.loggedIn.next(false);
  }

  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }

  addEmployee(data: any) : Observable<any>{
    return this._http.post(this.baseUrl, data);
  }

  updateEmployee(id:number , data: any) : Observable<any>{
    return this._http.put(`${this.baseUrl}/${id}`, data);
  }

  getEmployeeList(): Observable<any> {
    return this._http.get(this.baseUrl);
  }

  deleteEmployee(id: number): Observable<any> {
    return this._http.delete(`${this.baseUrl}/${id}`);
  }

}
