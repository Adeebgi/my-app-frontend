import { Component } from '@angular/core';
import { Header } from '../admin/core/components/header/header';
import { Footer } from '../admin/core/components/footer/footer';
import { CategoriesRoutingModule } from './features/categories/categories-routing-module';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-public',
  imports: [Header, Footer, CategoriesRoutingModule,RouterModule],
  templateUrl: './public.component.html',
  styleUrl: './public.component.scss',
})
export class Public {}
