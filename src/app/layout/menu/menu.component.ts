import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit } from '@angular/core';
import { MenuService } from '../../core/services/menu.service';
import { MenuItemInterface } from './interface/menu-item.interface';
import { UserService } from '../../core/services/user.service';
import { Router } from '@angular/router';
import { AppUtilService } from '../../core/services/app-util.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import JSON_MENU from './json/menu.json';

@Component({
  selector: 'app-menu',
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
})
export class MenuComponent implements OnInit {

  itemsMenu: MenuItemInterface[] = [];
  openMenu: boolean;
  showMenu: boolean;
  icons: any;
  
  constructor(
    private menuService: MenuService,
    private userService: UserService,
    private destroyRef: DestroyRef,
    private router: Router,
    private appUtilService: AppUtilService,
  ) {
    this.openMenu = menuService.isMenuOpen;
    this.showMenu = userService.userLogged;
    this.icons = this.appUtilService.icons;
    this.itemsMenu = structuredClone(JSON_MENU.items);
  }
  
  ngOnInit(): void {
    this.subscribeEvents();
  }

  subscribeEvents(): void {
    this.userService.userLoggedObservable$
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(( logged: boolean) => {
      this.showMenu = logged;
    })

    this.menuService.openMenuObservable$
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(( open: boolean ) => {
      this.openMenu = open;
      console.log('sexooo');
      console.log(this.openMenu);
    })
  }

  currentUrl(url: string): boolean {
    return url == this.router.url;
  }

  redirectUrl(url: string): void {
    if (!this.currentUrl(url)) {
      this.router.navigate([url]).catch();
    }
  }
   
  aa(): void {
    console.log('aaaa');
    console.log(this.itemsMenu);
  }

}
