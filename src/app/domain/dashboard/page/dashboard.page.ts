import { AfterViewInit, ChangeDetectionStrategy, Component, DestroyRef, OnInit, ViewChild } from '@angular/core';
import { UserService } from '../../../core/services/user.service';
import { UserResponseInterface } from '../../../core/data/interface/response/user-response.interface';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { CryptoDataService } from '../../../core/services/crypto-data.service';
import { AdquiredCryptoCoin, CryptoCoin } from '../../../core/data/interface/response/crypto-data-response.interface';
import { TransactionResponseInterface } from '../../../core/data/interface/response/transaction-response.interface';
import { AppUtilService } from '../../../core/services/app-util.service';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    MatTabsModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
  ],
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.scss',
})
export class DashboardPage implements OnInit, AfterViewInit { 
  currentUser: UserResponseInterface;
  
  availableCryptoColumns: string[] = ['coin', 'price', 'change', 'volume', 'marketCap'];
  adquiredCryptoColumns: string[] = ['ticker', 'name', 'quantity', 'detail'];
  transactionColumns: string[] = ['ticker', 'amount', 'quantity', 'type', 'date', 'receptor', 'issuer'];


  availableCryptoCoinsSource = new MatTableDataSource<CryptoCoin>([]);
  adquiredCryptoDataSource = new MatTableDataSource<AdquiredCryptoCoin>([]);
  transactionDataSource = new MatTableDataSource<TransactionResponseInterface>([]);


  @ViewChild('availablePaginator', {static: false}) availablePaginator!: MatPaginator;
  @ViewChild('adquiredPaginator', {static: false}) adquiredPaginator!: MatPaginator;
  @ViewChild('transactionPaginator', {static: false}) transactionPaginator!: MatPaginator;


  constructor(
    private userService: UserService,
    private destroyRef: DestroyRef,
    private cryptoDataService: CryptoDataService,
    private appUtil: AppUtilService
  ) {
    this.currentUser = userService.currentUser;
  
  }

  ngOnInit(): void {
    this.setDataSources();
  }

  ngAfterViewInit(): void {
    this.availableCryptoCoinsSource.paginator = this.availablePaginator;
    this.adquiredCryptoDataSource.paginator = this.adquiredPaginator;
    this.transactionDataSource.paginator = this.transactionPaginator; 
  }

  setDataSources(): void {
    this.cryptoDataService.getCryptoCoinsRequest()
    .then((response) => {
      if (response.status === 'success') {
        this.availableCryptoCoinsSource.data = response.data.coins;
      }
    })
    .catch((error: any) => console.log(error))
  }


  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.availableCryptoCoinsSource.filter = filterValue.trim().toLowerCase();
    this.adquiredCryptoDataSource.filter = filterValue.trim().toLowerCase();
    this.transactionDataSource.filter = filterValue.trim().toLowerCase();
  }

  formattedType(type: string): string {
    switch(type) {
      case 'buy':
        return 'Compra';
      case 'sell':
        return 'Venta';
      case 'transfer':
        return 'Transferencia';
      default:
        return '';
    }
  }

  formatNumberToTwoDecimals(value: string): number {
    const num = parseFloat(value);
    if (isNaN(num)) {
      return 0; // Or handle error as appropriate
    }
    return parseFloat(num.toFixed(2));
  }

  formatToBillions(value: string): string {
    const num = parseFloat(value);
    if (isNaN(num)) {
      return '0';
    }
    if (num >= 1_000_000_000) {
      return (num / 1_000_000_000).toFixed(2) + 'B';
    } else if (num >= 1_000_000) {
        return (num / 1_000_000).toFixed(2) + 'M';
    } else if (num >= 1_000) {
        return (num / 1_000).toFixed(2) + 'K';
    }
    return num.toFixed(2);
  }

}
