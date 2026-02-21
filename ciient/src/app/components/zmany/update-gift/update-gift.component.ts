import { ChangeDetectorRef, Component, Input, inject } from '@angular/core';
import { Gift } from '../../models/gift.model';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { GiftService } from '../../services/gift.service';
 import { uniqueValidator } from '../../validators/unique.validators';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs'
@Component({
  selector: 'app-update-gift',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './update-gift.component.html',
  styleUrl: './update-gift.component.css'
})
export class UpdateGiftComponent {
  
  giftService=inject(GiftService)
  
 listGift!:Gift[]
 
   @Input()
  id:number=-1 
  @Input()
  flag:boolean=false
  @Input()
  gift:Gift=new Gift()
 
 
  
frmGift: FormGroup=new FormGroup({name:new FormControl(),donor:new FormControl(),price:new FormControl()});
//  id: new FormControl(0, [Validators.required,uniqueValidator(this.listGift,'id')]),
  

   ngOnInit(){
    this.giftService.get().subscribe((data)=>this.listGift=data)
    this.frmGift= new FormGroup({
      name: new FormControl( this.gift.name, [Validators.required]),//,uniqueValidator(this.listGift,'name',this.id)
      donor: new FormControl(this.gift.donor, [Validators.required]),
      price: new FormControl(10, [Validators.required])
     }) 
   }
   setFlag(){
 this.flag=!this.flag
   }
   UpdateGift(){
    console.log(this.gift);
     let gift:Gift=new Gift()
     gift.id=this.id;
     gift.name=this.frmGift.controls['name'].value;
     gift.donor=this.frmGift.controls['donor'].value;
     gift.price=this.frmGift.controls['price'].value
     this.giftService.update(gift).subscribe(data=>{})
     this.frmGift.reset();
     this.setFlag();
   }
 }

