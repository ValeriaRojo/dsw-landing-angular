import { Routes } from '@angular/router';
import { HomeScreen } from './screens/home-screen/home-screen';
import { PerfilScreen } from './screens/perfil-screen/perfil-screen';
import { DocumentationScreen } from './screens/documentation-screen/documentation-screen';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeScreen },
  { path: 'perfil', component: PerfilScreen },
  { path: 'documentation', component: DocumentationScreen },
  { path: '**', redirectTo: 'home' }
];