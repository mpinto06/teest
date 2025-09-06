import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { UserResponseInterface } from "../data/interface/response/user-response.interface";
import { UserLoginRequestInterface } from "../data/interface/request/user-login-request.interface";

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

    get currentUser(): UserResponseInterface  {
      return JSON.parse(sessionStorage.getItem('user') || '{}');
    }


    // loginUser(request: UserLoginRequestInterface): Promise<UserResponseInterface> {
    //   //ESTO DEBERÍA LLAMAR A UNA API, AL SER UNA PRUEBA DE FRONT SE UTILIZA LA DATA DEL LOCALSTORAGE
      
    // }


}