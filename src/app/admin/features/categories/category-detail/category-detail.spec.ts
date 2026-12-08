import { ComponentFixture, TestBed } from '@angular/core/testing';

import { categoryDetail } from './category-detail';
import { CategoryDetail } from '../../../../public/features/categories/category-detail/category-detail';

describe('CategoryEditor', () => {
  let component: CategoryDetail;
  let fixture: ComponentFixture<CategoryDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
