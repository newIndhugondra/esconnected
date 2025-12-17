import { Component } from '@angular/core';

import { ApiService } from '../api.service';

import { Loan } from '../../Loan';
 
@Component({

  selector: 'app-apiclient',

  templateUrl: './apiclient.component.html',

  styleUrl: './apiclient.component.css'

})

export class ApiclientComponent {
 
  loan:Loan = new Loan();
 
  constructor(private apiService:ApiService){

  }
 
  fetchLoanById(pid:any): Loan{

     this.apiService.getLoanById(pid).subscribe((loan)=>{

      this.loan = loan;

    });
 
     return this.loan;

  }

}

 