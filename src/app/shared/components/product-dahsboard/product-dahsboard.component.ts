import { Component, OnInit } from '@angular/core';
import { Iprod } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-dahsboard',
  templateUrl: './product-dahsboard.component.html',
  styleUrls: ['./product-dahsboard.component.scss']
})
export class ProductDahsboardComponent implements OnInit {
  prodArr !: Array<Iprod> 
  constructor(
    private _prodService : ProductService
  ) { }

  ngOnInit(): void {
    this.fetchProd()
  }

  fetchProd(){
    this._prodService.fetchProd()
    .subscribe({
      next : res => {
        this.prodArr = res
      }
    })
  }

  trackByFun(index : number, prod : Iprod){
    return prod.pId
  }

}
