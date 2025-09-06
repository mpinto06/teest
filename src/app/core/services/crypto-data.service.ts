import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AppUtilService } from './app-util.service';
import { firstValueFrom } from 'rxjs';
import { CryptoDataResponseInterface } from '../data/interface/response/crypto-data-response.interface';


@Injectable({
  providedIn: 'root'
})
export class CryptoDataService {


  headers: HttpHeaders;
  constructor(
    private appUtil: AppUtilService,
    private http: HttpClient
  ) {       
    this.headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });
  }  
  
  getCryptoCoinsRequest(): Promise<CryptoDataResponseInterface> {
    const url = 'https://api.coinranking.com/v2/coins?tiers[]=1';
    const headers = this.headers;
    return firstValueFrom(this.http.get<CryptoDataResponseInterface>(url, {headers} ));
  }



}
