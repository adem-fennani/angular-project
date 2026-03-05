import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// Components are now loaded via feature modules (lazy loaded)

const routes: Routes = [

 {path:'', redirectTo:'home', pathMatch:'full'},

 { path: 'home', loadChildren: () => import('./core/home/home.module').then(m => m.HomeModule) },
 { path: 'listsugg', loadChildren: () => import('./core/list-suggestion/list-suggestion.module').then(m => m.ListSuggestionModule) },
 { path: 'create', loadChildren: () => import('./core/suggestion-form/suggestion-form.module').then(m => m.SuggestionFormModule) },
 { path: '**', loadChildren: () => import('./core/not-found/not-found.module').then(m => m.NotFoundModule) },



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
