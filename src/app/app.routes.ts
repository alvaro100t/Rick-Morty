import { Routes } from '@angular/router';

export const routes: Routes = [
{path: '',
 loadComponent: () => import('./features/pages/components/character-list/character-list').then(m => m.CharacterList)              

}
];
