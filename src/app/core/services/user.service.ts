import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
  })

export class UserService {
    private userLoggedSubject$: BehaviorSubject<boolean> = new BehaviorSubject(false);
  
    loginEvent() {
      this.userLoggedSubject$.next(true);
    }
  
    logoutEvent() {
      this.userLoggedSubject$.next(false);
    }
  
    get userLoggedObservable$(): Observable<boolean> {
      return this.userLoggedSubject$.asObservable();
    }
  
    get userLogged(): boolean {
      return this.userLoggedSubject$.getValue();
    }


}