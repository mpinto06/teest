import { CanActivateFn, Routes, Router } from '@angular/router';
import { MainContainerComponent } from './layout/main-container/main-container.component';
import { inject } from '@angular/core';
import { authGuard } from './core/guards/auth.guard';
import { anonymousGuard } from './core/guards/anonymous.guard';

const redirectBasedOnUser: CanActivateFn = () => {
    const router = inject(Router);
    const user = sessionStorage.getItem('user');

    if (user) {
        router.navigate(['/dashboard']);
        return false;
    } else {
        return true;
    }
};

export const routes: Routes = [
    {
        path: '',
        component: MainContainerComponent,

        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            },
            {
                path: 'dashboard',
                loadComponent: () => import('./domain/dashboard/page/dashboard.page').then(m => m.DashboardPage),
                canActivate: [authGuard]
            },
            {
                path: 'home',
                loadComponent: () => import('./domain/home/page/home.page').then(m => m.HomePage),
                canActivate: [anonymousGuard]
            },
            {
                path: 'login',
                loadComponent: () => import('./domain/login/login.component').then(m => m.LoginComponent),
                canActivate: [anonymousGuard]
            },
            {
                path: 'register',
                loadComponent: () => import('./domain/register/register.component').then(m => m.RegisterComponent),
                canActivate: [anonymousGuard]
            },
        ]
    }
];
