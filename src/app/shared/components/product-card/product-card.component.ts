import { Component, Input, OnInit } from '@angular/core';
import { Iprod } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
  @Input() prodObj !: Iprod
  constructor(
    private _ProductService : ProductService,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
  }

  onUpdate(obj: Iprod, status: "InProgress" | "Dispatched" | "Delivered"){
    let updatedObj : Iprod = {
      pName : obj.pName,
      pInfo : obj.pInfo,
      pStatus : status,
      pId : obj.pId
    }
    this._ProductService.onUpdate(updatedObj)
      .subscribe({
        next : res => {
          this._snackBar.openSnackBar(res.msg)
        },
        error : err => {
          this._snackBar.openSnackBar(err.msg)

        }
      })


  }

}
