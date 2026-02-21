import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { GiftService } from '../../services/gift.service';
import { Gift } from '../../models/gift.model';
import { uniqueValidator } from '../../validators/unique.validators';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs'
@Component({
  selector: 'app-add-gift',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './add-gift.component.html',
  styleUrl: './add-gift.component.css'
})
export class AddGiftComponent {

 flag:boolean=false
 giftService=inject(GiftService)
listGift:Gift[]=[]//this.giftService.get().subscribe((data)=>this.listGift=data)
frmGift: FormGroup=new FormGroup({name:new FormControl(),donor:new FormControl(),price:new FormControl()});
 ngOnInit(){
    this.giftService.get().subscribe((data)=>this.listGift=data)
    this.frmGift= new FormGroup({
      id: new FormControl(0, [Validators.required]), //,uniqueValidator(this.listGift,'id',-1)
      name: new FormControl( '', [Validators.required]),//,uniqueValidator(this.listGift,'name',-1)
      donor: new FormControl('', [Validators.required]),
      price: new FormControl(10, [Validators.required])
     }) 
  }
//  frmGift: FormGroup = new FormGroup({
//   id: new FormControl(0, [Validators.required,uniqueValidator(this.listGift,'id',-1)]), 
//   name: new FormControl('', [Validators.required ,uniqueValidator(this.listGift,'name',-1)]),
//   donor: new FormControl('', [Validators.required]),
//   price: new FormControl(10, [Validators.required])
      
  
  
//   })
  setFlag(){
this.flag=!this.flag
  }
  add(gift:Gift | undefined){
    if(gift){
      this.giftService.add(gift).subscribe(data=> this.giftService.get().subscribe((data)=>this.listGift=data))
    
      
    }
  }
  addGift(){
    let gift:Gift=new Gift()
    gift.id=this.frmGift.controls['id'].value;
    gift.name=this.frmGift.controls['name'].value;
    gift.donor=this.frmGift.controls['donor'].value;
    gift.price=this.frmGift.controls['price'].value
    this.add(gift)
     this.frmGift.reset();
    this.setFlag();
      console.log(this.listGift);
  }
}
