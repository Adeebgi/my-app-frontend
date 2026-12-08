import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PostService } from '../../../../core/services/post.service';
import {IPost} from '../../../../core/interfaces/models/post.model.interface';

@Component({
  selector: 'app-posts-list',
  imports: [
    RouterLink
  ],
  templateUrl: './post-list.html',
  styleUrl: './post-list.scss',
})
export class PostList {

  @Input () tag: string ='';

  posts:IPost []= [];

  postService = inject(PostService)

  constructor(){

    this.postService.getPosts().subscribe((data)=>{

      this.posts= data; 
    })


  }
  
}
