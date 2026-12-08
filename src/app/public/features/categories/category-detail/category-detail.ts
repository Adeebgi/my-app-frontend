import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PostList } from '../../posts/posts-list/post-list';
import { PostDetail } from '../../posts/post-detail/post-detail';

@Component({
  selector: 'app-category-detail',
  imports: [
       PostList
  ],
  templateUrl: './category-detail.html',
  styleUrl: './category-detail.scss',
})
export class CategoryDetail {

    route = inject(ActivatedRoute);
  category = ''

   constructor() {
     this.route.params.subscribe(params => {
       this.category = params['category'];
     });
   }
}
