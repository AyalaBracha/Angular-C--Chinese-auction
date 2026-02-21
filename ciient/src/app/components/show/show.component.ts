
import { Component, inject } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { DataViewModule } from 'primeng/dataview';
import { TagModule } from 'primeng/tag';
import { RatingModule } from 'primeng/rating';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { Toast, ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { GiftService } from '../../services/gift.service';
import { Gift } from '../../models/gift.model';
import { FormsModule } from '@angular/forms';
import { GiftCart } from '../../models/giftCart.model';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import{RouterOutlet,RouterModule,RouterLinkActive, Router, RouteConfigLoadStart, ActivatedRoute} from '@angular/router'
@Component({
    selector: 'app-show',
    templateUrl: './show.component.html',
    standalone: true,
    imports: [
      DataViewModule,
      TagModule,
      RatingModule,
      FormsModule,
      ButtonModule,
      CommonModule,HttpClientModule,ToastModule,RouterOutlet,RouterModule,RouterLinkActive
    ],
    providers: [GiftService,MessageService],
})
export class ShowComponent {
   
    layout: any = 'list';
    defult:string="no participent"
    router: Router = inject(Router);
    activatedRoute: ActivatedRoute = inject(ActivatedRoute);
    products!: Gift[];
    temp:any=sessionStorage.getItem("buyer")||JSON.stringify([])
    listGift:GiftCart[]=JSON.parse(this.temp);
    newgift:GiftCart=new GiftCart();
    constructor(private messageService: MessageService) {}
    giftService=inject(GiftService)
    ngOnInit() {
        this.giftService.get().subscribe((data: Gift[]) => (this.products = data));
        if(this.listGift.length==0){
            sessionStorage.setItem("buyer",JSON.stringify([]))
        }
        // var m=sessionStorage.getItem("buyer")
        // if(m!=null){
        //    sessionStorage.setItem("buyer",m)
        // }
        // else{
        //     sessionStorage.setItem("buyer",JSON.stringify([]))
        // }
        
    }
    showSuccess() {
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'git add success' });
    }
    navigat() {
        this.router.navigate(['chart/'], {relativeTo: this.activatedRoute.parent})   
    }  
addToChart(gift:Gift){
    // localStorage.setItem("buyer",JSON.stringify(this.listGift))
    var m=sessionStorage.getItem("buyer")
                if(m!=null){
    this.listGift=JSON.parse(m) 
    let i = 0
    for (; i < this.listGift.length&&gift.id!=this.listGift[i].id; i++); 
        
    if(i!=this.listGift.length)
    {
        this.listGift[i].quentity++;
    }
    else{
       
        this.newgift.id=gift.id
        this.newgift.name=gift.name
        this.newgift.price=gift.price
        this.newgift.image=gift.image
        this.newgift.donor=gift.donor
        this.listGift.push(this.newgift)
    console.log(this.listGift);
    }

    
    sessionStorage.setItem("buyer",JSON.stringify(this.listGift)) 
    this.showSuccess()
    
    

};
    
}

}

