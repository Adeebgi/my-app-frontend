import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PostService } from '../../../../core/services/post.service';
import { IPost } from '../../../../core/interfaces/models/post.model.interface';
import moment from 'moment';

@Component({
  selector: 'app-post-detail',
  imports: [
    RouterLink
  ],
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.scss',
})
export class PostDetail {

  moment: any = moment

  route = inject (ActivatedRoute);
  postService = inject(PostService)

  post? : IPost

  constructor(){
    this.route.params.subscribe((params)=>{

      this.postService.getPostBySlug(params['slug']).subscribe((data)=> {

        this.post = data;
      })

    })
  }
}

