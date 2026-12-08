import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostsList } from './posts-list/posts-list';
import { PostEdito } from './post-editor/post-editor';

const routes: Routes = [
  {
    path: '', component:PostsList
  }, {
    path: 'post/:id', component:PostEdito
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PostsRoutingModule {}
