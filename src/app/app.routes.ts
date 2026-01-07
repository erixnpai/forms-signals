import { Routes } from '@angular/router';
import { FormSignals } from './form-signals/form-signals';

export const routes: Routes = [
    {
        path: 'forms',
        component: FormSignals
    },
    {
    path: '',
    redirectTo: '/reactive-form',
    pathMatch: 'full',
  },
];
