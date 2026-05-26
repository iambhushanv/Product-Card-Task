import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDahsboardComponent } from './product-dahsboard.component';

describe('ProductDahsboardComponent', () => {
  let component: ProductDahsboardComponent;
  let fixture: ComponentFixture<ProductDahsboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductDahsboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDahsboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
