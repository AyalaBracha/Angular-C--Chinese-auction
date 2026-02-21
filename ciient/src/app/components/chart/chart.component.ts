// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-chart',
//   standalone: true,
//   imports: [],
//   templateUrl: './chart.component.html',
//   styleUrl: './chart.component.css'
// })
// export class ChartComponent {

// }
import { Component, inject } from '@angular/core';
import { ToolbarModule } from 'primeng/toolbar';
import { DataViewModule } from 'primeng/dataview';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CommonModule } from '@angular/common';
import { GiftService } from '../../services/gift.service';
import { Gift } from '../../models/gift.model';
import { GiftCart } from '../../models/giftCart.model';
import { HttpClientModule } from '@angular/common/http';
import{RouterOutlet,RouterModule,RouterLinkActive, Router} from '@angular/router'
import { GiftUserService } from '../../services/gift-user.service';
import { Toast, ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
@Component({
    selector: 'app-chart',
    templateUrl: './chart.component.html',
    standalone: true,
    imports: [ToastModule,DataViewModule,ToolbarModule, ButtonModule, TagModule, CommonModule,HttpClientModule,RouterOutlet,RouterModule,RouterLinkActive],
    providers: [GiftService,MessageService]
})
export class ChartComponent {
    gifts!: GiftCart[];
    router: Router = inject(Router);
    count:number=0;
    sum:number=0
  activatedRoute: ActivatedRoute = inject(ActivatedRoute);

    constructor(private giftService: GiftService,private giftUserService:GiftUserService,private messageService: MessageService) {}

    ngOnInit() {
      var m=sessionStorage.getItem("buyer")
      if(m!=null){
        this.gifts=JSON.parse(m)
        
        for (let i = 0; i < this.gifts.length; i++) {
          for (let j = 0; j < this.gifts[i].quentity; j++) {
           this.sum=this.sum+this.gifts[i].price
            this.count=this.count+1
          }
         
        } 
    }
  }
  add(id:Number){
    var m=sessionStorage.getItem("buyer")
    if(m!=null){
      this.gifts=JSON.parse(m) 
  }
  let i = 0
  for (;id!=this.gifts[i].id; i++); 
  this.count++
  this.sum=this.sum+this.gifts[i].price   
    this.gifts[i].quentity++;
     
  
  
  
   
  this.showSuccess1()
  sessionStorage.setItem("buyer",JSON.stringify(this.gifts)) 
  

  }
  delte(id:Number){
    var m=sessionStorage.getItem("buyer")
      if(m!=null){
        this.gifts=JSON.parse(m) 
    }
    let i = 0
    for (;id!=this.gifts[i].id; i++); 
    this.count--
    this.sum=this.sum-this.gifts[i].price   
    if(this.gifts[i].quentity!=1)
    {
        this.gifts[i].quentity--;
       
    }
    else{

        this.gifts.splice(i,1)
    console.log(this.gifts);
    }
    
     
    this.showSuccess()
    sessionStorage.setItem("buyer",JSON.stringify(this.gifts)) 
    

  }
  showSuccess() {
    this.messageService.add({ severity: 'success', summary: 'Success', detail: 'gift delete success' });
}
showSuccess1() {
  this.messageService.add({ severity: 'success', summary: 'Success', detail: 'gift add success' });
}   
    payment(){ 
     
      this.router.navigate(['register/'], {relativeTo: this.activatedRoute.parent}) } 
    //  this.giftUserService.pay(this.gifts,1).subscribe((data)=>{})
    }
  
