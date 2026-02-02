import { Routes } from '@angular/router';
import { CounterPageComponent } from './pages/counter/counter-page';import { Hero } from './pages/hero/hero';

export const routes: Routes = [

    {
        path: '',
        component: CounterPageComponent,
    },

    {
    path: 'hero',
    component: Hero,
    }

];
