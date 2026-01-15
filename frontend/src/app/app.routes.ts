import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { RequestDocumentComponent } from './components/request-document/request-document.component';
import { DiocesePortalComponent } from './components/diocese-portal/diocese-portal.component';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'request', component: RequestDocumentComponent },
    { path: 'diocese', component: DiocesePortalComponent },
    { path: '', redirectTo: '/login', pathMatch: 'full' }
];
