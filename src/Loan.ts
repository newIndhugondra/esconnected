
export class Loan {
    loanId?: number;
   borrowerName?: string;
   dateBorrowed?: string;
   tenure?: number;
   balanceEMI?: number;
   loanStatus?: boolean;
   amount?: number;
 
   constructor(
     loanId?: number,
     borrowerName?: string,
     dateBorrowed?: string,
     tenure?: number,
     balanceEMI?: number,
     loanStatus?: boolean,
     amount?: number
   ) {
     this.loanId = loanId;
     this.borrowerName = borrowerName;
     this.dateBorrowed = dateBorrowed;
     this.tenure = tenure;
     this.balanceEMI = balanceEMI;
     this.loanStatus = loanStatus;
     this.amount = amount;
   }
 }
 