import { Component, Input } from '@angular/core';
import { Transaction } from '../transaction';
@Component({
  selector: 'app-transaction-row',
  standalone: false,
  templateUrl: './transaction-row.component.html',
  styleUrls: ['./transaction-row.component.scss']
})
export class TransactionRowComponent {

  @Input() transaction: Transaction;
  xtzRate = 3.10;
}
