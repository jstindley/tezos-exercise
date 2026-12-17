import { Component, OnInit } from '@angular/core';
import { Transaction } from '../transaction';
import { Store } from '@ngrx/store';
import { State } from '../state/transaction-interface';
import { Observable } from 'rxjs';
import { TransactionSource } from '../datasource';

@Component({
  selector: 'app-transaction-list',
  standalone: false,
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.scss']
})
export class TransactionListComponent implements OnInit {
  transactions$: Observable<Transaction[]>;
  transactions: TransactionSource;

  constructor(private store: Store<State>) { }

  ngOnInit(): void {
    this.transactions = new TransactionSource(this.store);
  }

}
