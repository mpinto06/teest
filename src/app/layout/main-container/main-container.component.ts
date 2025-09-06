import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { RouterOutlet } from '@angular/router';
import { MenuComponent } from '../menu/menu.component';
import { UserResponseInterface } from '../../core/data/interface/response/user-response.interface';
import { MenuService } from '../../core/services/menu.service';
import { UserService } from '../../core/services/user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-container',
  imports: [
    CommonModule,
    HeaderComponent,
    RouterOutlet,
    MenuComponent,
],
  templateUrl: './main-container.component.html',
  styleUrl: './main-container.component.scss',
})
export class MainContainerComponent implements OnInit{
  openMenu: boolean;
  userLogged: boolean;

  constructor(
    private menuService: MenuService,
    private userService: UserService
  ) {
    this.openMenu = menuService.isMenuOpen;
    this.userLogged = userService.userLogged;
  }


  ngOnInit(): void {
    let user: UserResponseInterface = {
      'firstName': 'Miguel',
      'lastName': 'Pinto',
      'username': 'mpinto06',
      'email': 'miguelep0106@gmail.com'
    }

    this.menuService.openMenuObservable$
    .subscribe((value) => {
      this.openMenu = value;
    })

    this.userService.userLoggedObservable$
    .subscribe((value) => {
      this.userLogged = value;
    })

    sessionStorage.setItem('user', JSON.stringify(user));
  } 
}
