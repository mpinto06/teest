import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef } from '@angular/core';
import { MenuService } from '../../core/services/menu.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserService } from '../../core/services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent { 
  openMenu: boolean;
  userLogged: boolean;

  constructor (
    private menuService: MenuService,
    private destroyRef: DestroyRef,
    private userService: UserService,
    private router: Router
  ) {
    this.openMenu = menuService.isMenuOpen;
    this.userLogged = userService.userLogged;
  }

  ngOnInit(): void { 
    this.menuService.openMenuObservable$
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe((value) => {
      this.openMenu = value;
    })

    this.userService.userLoggedObservable$
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe((value) => {
      this.userLogged = value;
    })
  }
  

  toggle(): void {
    console.log('cine');
    this.menuService.toggle();
  }

  redirectTo(url: string): void {
    this.router.navigate([url]).catch();
  }

  logout(): void {
    sessionStorage.removeItem('user');
    this.userService.logoutEvent();
    this.redirectTo('/login');
  }
  

}
