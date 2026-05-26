import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Iprod } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  @ViewChild('productname') productname !: ElementRef
  @ViewChild('productdetails') productdetails !: ElementRef
  constructor(
    private _prodService : ProductService,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
  }

  onAdd(){
    let productnameVal = this.productname.nativeElement.value
    let productdetailsVal = this.productdetails.nativeElement.value
    if(productnameVal.length > 0 && productdetailsVal.length > 0){
       let newProd : Iprod = {
        pName : productnameVal,
        pInfo : productdetailsVal,
        pId : Date.now().toString(),
        pStatus : 'InProgress'
       }
       this._prodService.onProdAdd(newProd)
       .subscribe({
        next : res => {
          this._snackBar.openSnackBar(res.msg)
          this.productname.nativeElement.value = ''
          this.productdetails.nativeElement.value = ''
        },
        error : err => {
          this._snackBar.openSnackBar(err.msg)
        }
       })
       
    }
   
  }

}
