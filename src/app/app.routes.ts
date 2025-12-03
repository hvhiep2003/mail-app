import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'mailbox',
    loadComponent: () => import('./pages/mailbox/mailbox.page').then(m => m.MailboxPage)
  },
  {
    path: 'account',
    loadComponent: () => import('./pages/account/account.page').then(m => m.AccountPage)
  },
  {
    path: 'add-user',
    loadComponent: () =>
      import('./pages/add-user/add-user.page').then(m => m.AddUserPage)
  },
  {
    path: 'account-info',
    loadComponent: () => import('./pages/account-info/account-info.page').then(m => m.AccountInfoPage)
  },
  {
    path: 'email-detail',
    loadComponent: () => import('./pages/email-detail/email-detail.page').then(m => m.EmailDetailPage)
  },

];
