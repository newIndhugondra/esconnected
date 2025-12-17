import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Loan } from '../Loan';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http:HttpClient) { }
  
 
  getLoanById(pid:any):Observable<Loan>{
    const url:string = "http://localhost:8050/loan/api/v1.0/fetch/"+pid;
    return this.http.get(url);
  }
}