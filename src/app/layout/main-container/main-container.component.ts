import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { RouterOutlet } from '@angular/router';
import { MenuComponent } from '../menu/menu.component';
import { UserResponseInterface } from '../../core/data/interface/user-response.interface';

@Component({
  selector: 'app-main-container',
  imports: [
    HeaderComponent, 
    RouterOutlet,
    MenuComponent
  ],
  templateUrl: './main-container.component.html',
  styleUrl: './main-container.component.scss',
})
export class MainContainerComponent implements OnInit{
  ngOnInit(): void {
    let user: UserResponseInterface = {
      'firstName': 'Miguel',
      'lastName': 'Pinto',
      'username': 'mpinto06',
      'email': 'miguelep0106@gmail.com'
    }

    sessionStorage.setItem('user', JSON.stringify(user));
  } 
}
