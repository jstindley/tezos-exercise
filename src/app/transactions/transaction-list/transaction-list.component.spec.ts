import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TransactionListComponent } from './transaction-list.component';
import { TransactionRowComponent } from '../transaction-row/transaction-row.component';
import { provideMockStore } from '@ngrx/store/testing';
import { ScrollingModule } from '@angular/cdk/scrolling';

describe('TransactionListComponent', () => {
  let component: TransactionListComponent;
  let fixture: ComponentFixture<TransactionListComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TransactionListComponent, TransactionRowComponent ],
      imports: [ScrollingModule],
      providers: [
        provideMockStore({
          initialState: {
            transactions: {
              transactions: [],
              cursor: 0,
              error: ''
            }
          }
        })
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
