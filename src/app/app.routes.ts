import { Routes } from '@angular/router';
import { PersonListComponent } from './components/person-list/person-list';
import { PersonFormComponent } from './components/person-form/person-form';
import { PersonDeleteComponent } from './components/person-delete/person-delete';

export const routes: Routes = [
    { path: '', redirectTo: 'people', pathMatch: 'full' },
    { path: 'people', component: PersonListComponent },
    { path: 'people/new', component: PersonFormComponent },
    { path: 'people/:id/edit', component: PersonFormComponent },
    { path: 'people/:id/delete', component: PersonDeleteComponent }
];
