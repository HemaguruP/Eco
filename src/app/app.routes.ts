import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

import { HomeComponent } from './features/home/home/home';
import { LoginComponent } from './features/auth/login/login';
import { RegisterComponent } from './features/auth/register/register';
import { DashboardComponent } from './features/dashboard/dashboard/dashboard';
import { LogCommuteComponent } from './features/commute/log-commute/log-commute';
import { LeaderboardComponent } from './features/leaderboard/leaderboard/leaderboard';
import { SidebarComponent } from './shared/sidebar/sidebar';
import { Group } from './features/group/group/group';
import { CreateGroup } from './features/group/create-group/create-group';
import { AddGrpMem } from './features/group/add-grp-mem/add-grp-mem';

export const routes: Routes = [
    // { path:'', component: HomeComponent },
    // { path:'login', component: LoginComponent },
    // { path:'register', component: RegisterComponent },
    // { path:'dashboard', component: DashboardComponent, canActivate:[authGuard] },
    // { path:'log-commute', component: LogCommuteComponent, canActivate:[authGuard] },
    // { path:'leaderboard', component: LeaderboardComponent, canActivate:[authGuard] }

    { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', loadComponent: () => import('./features/home/home/home').then(m => m.HomeComponent) },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
{path:'sidebar',component:SidebarComponent},
{path:'log-commute',component:LogCommuteComponent},
  { path: 'dashboard', component: DashboardComponent }  ,
  {path:'leaderboard',component:LeaderboardComponent},
  {path:'group',component:Group},
  {path:'create',component:CreateGroup},
  {path:'addgrp',component:AddGrpMem}
];