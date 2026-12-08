import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostEdito } from './post-edito';

describe('PostEdito', () => {
  let component: PostEdito;
  let fixture: ComponentFixture<PostEdito>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostEdito],
    }).compileComponents();

    fixture = TestBed.createComponent(PostEdito);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
