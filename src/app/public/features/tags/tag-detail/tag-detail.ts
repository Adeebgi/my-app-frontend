import { Component, inject } from '@angular/core';
import { PostList } from '../../posts/posts-list/post-list';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-tag-detail',
  standalone:true,
  imports: [PostList],
  templateUrl: './tag-detail.html',
  styleUrl: './tag-detail.scss',
})
export class TagDetail {

  route = inject(ActivatedRoute)
  tag = ''

  constructor(){

    this.route.params.subscribe(params => {

      this.tag = params['tag']
    })
  }
}


