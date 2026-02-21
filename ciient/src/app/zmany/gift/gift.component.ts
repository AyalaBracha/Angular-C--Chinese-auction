import { Component, Input, ViewChild, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GiftService } from '../../services/gift.service';
import { Gift } from '../../models/gift.model';
import { AddGiftComponent } from '../add-gift/add-gift.component';
import { UpdateGiftComponent } from '../update-gift/update-gift.component';



@Component({
  selector: 'app-gift',
  standalone: true,
  imports: [FormsModule,AddGiftComponent,UpdateGiftComponent],
  templateUrl: './gift.component.html',
  styleUrl: './gift.component.css'
})
export class GiftComponent {
  giftService=inject(GiftService)
listGift!:Gift[]
flag:boolean=false
index:number=-1
gift:Gift=new Gift();
// idIndex:number=-1

  ngOnInit(){
this.giftService.get().subscribe((data)=>this.listGift=data)
  }
  deleteGift(id:number){
    this.giftService.delete(id).subscribe(data=>{})
  }
  setFlag(index:number){
this.index=index
    this.flag=!this.flag
    this.gift=this.listGift[index]
    console.log(this.gift);
    
      }

}
