import { Routes } from '@angular/router';
import { MainContainerComponent } from './layout/main-container/main-container.component';

export const routes: Routes = [
    {
        path: '',
        component: MainContainerComponent,
        children: [
            {
                path: '',
                redirectTo: 'home',
                pathMatch: 'full'
            },
            {
                path: 'home',
                loadComponent: () => import('./domain/home/page/home.page').then(m => m.HomePage)
            },
            {
                path: 'login',
                loadComponent: () => import('./domain/login/login.component').then(m => m.LoginComponent)
            },
            {
                path: 'register',
                loadComponent: () => import('./domain/register/register.component').then(m => m.RegisterComponent)
            }
        ]
    }
];
