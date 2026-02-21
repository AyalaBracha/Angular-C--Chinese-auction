// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-table-gift',
//   standalone: true,
//   imports: [],
//   templateUrl: './table-gift.component.html',
//   styleUrl: './table-gift.component.css'
// })
// export class TableGiftComponent {

// }
import { Component, NgModule, OnInit, inject } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { RippleModule } from 'primeng/ripple';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { CommonModule } from '@angular/common';
import { FileUploadModule } from 'primeng/fileupload';
import { DropdownModule } from 'primeng/dropdown';
import { TagModule } from 'primeng/tag';
import { RadioButtonModule } from 'primeng/radiobutton';
import { RatingModule } from 'primeng/rating';
import { FormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { GiftService } from '../../services/gift.service';
import { Gift } from '../../models/gift.model';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import{RouterOutlet,RouterModule,RouterLinkActive, Router, RouteConfigLoadStart} from '@angular/router'
import { GiftUserService } from '../../services/gift-user.service';
import { User } from '../../models/user.model';
import { DonorService } from '../../services/donor.service';
import { Donor } from '../../models/donor.model';

// import { NgModule } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';
// import { NoopAnimationsModule } from '@angular/platform-browser/animations';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
// import { BrowserAnimationsModule,NoopAnimationsModule} from '@angular/platform-browser/animations';
@Component({
    selector: 'app-table-gift',
    templateUrl: './table-gift.component.html',
    standalone: true,
    imports: [TableModule,HttpClientModule,CommonModule, DialogModule, RippleModule, ButtonModule, ToastModule, ToolbarModule, ConfirmDialogModule, InputTextModule, InputTextareaModule, FileUploadModule, DropdownModule, TagModule, RadioButtonModule, RatingModule, InputTextModule, FormsModule, InputNumberModule,RouterOutlet,RouterModule,RouterLinkActive],
    providers: [MessageService, ConfirmationService, GiftService],
    styles: [
        `:host ::ng-deep .p-dialog .product-image {
            width: 150px;
            margin: 0 auto 2rem auto;
            display: block;
        }`
    ]
})
export class TableGiftComponent implements OnInit{
    giftDialog: boolean = false;

    gifts!: Gift[];
    flag!:boolean
    gift!: Gift;
    donors!:Donor[];
    donorsName!:string[];

    selectedGifts!: Gift[] | null;
    flagManager:number=0
    submitted: boolean = false;
    flagunique: boolean = false;
    statuses: string[]=[];
    defult:string="no participent"

    constructor( private messageService: MessageService, private confirmationService: ConfirmationService,private giftUserService:GiftUserService,private donorService:DonorService) {}
    giftService=inject(GiftService)
    ngOnInit() {
        var v=sessionStorage.getItem("manager")
        if(v!=null)
        this.flagManager=parseInt(v)
        this.giftService.get().subscribe((data) => (this.gifts = data));
        this.donorService.get().subscribe((data)=>{
            for (let i = 0; i < data.length; i++) {
                this.statuses.push(data[i].firstName)  
                
            }
        }
 )
       
        
    }

    openNew() {
        this.flagunique=false;
        this.gift = new Gift();
        this.submitted = false;
        this.giftDialog = true;
        
    }

    // deleteSelectedProducts() {
    //     this.confirmationService.confirm({
    //         message: 'Are you sure you want to delete the selected products?',
    //         header: 'Confirm',
    //         icon: 'pi pi-exclamation-triangle',
    //         accept: () => {
    //             this.products = this.products.filter((val) => !this.selectedProducts?.includes(val));
    //             this.selectedProducts = null;
    //             this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
    //         }
    //     });
    // }

    editGift(gift:Gift) {
        // this.product = { ...product };
        // this.productDialog = true;
        this.gift = { ...gift };
        this.giftDialog = true;
    }
    // this.userService.manager(this.manager).subscribe({
    //     next: () => {
            
    //         this.visible = false;
    //         sessionStorage.setItem("manager",JSON.stringify(1))
    //         var v=sessionStorage.getItem("manager")
    //         if(v!=null)
    //         this.flagManager=parseInt(v)
    //     this.item=this.items2
                
    //                 }, 
    //     error: (error) => {
    //     console.error('you dont the manager:', error);
    //     this.visible = false;
    //     this.showError()
    //     this.router.navigate(['showGift/'], {relativeTo: this.activatedRoute.parent}) } 
    // })
    deleteGift(gift: Gift) {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete ' + gift.name + '?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
               this.giftService.delete(gift.id).subscribe({
                next: () => {
                this.loadDemoData()
                this.gift = new Gift();
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
            },  
                error: (error) => {
                    console.error('you dont the manager:', error);
                    this.showError()
                } })   
                
}})};
        
     
    
    showError() {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'You cant delete it because someone bought it' });
    }
    hideDialog() {
        this.flagunique=false;
        // this.productDialog = false;
        // this.submitted = false;
        this.giftDialog = false;
        this.submitted = false;
       
    }

    saveGift() {
        this.flagunique=false;
        this.submitted = true;
        // &&this.gift.donor?.trim()
        if (this.gift.name?.trim()&&this.gift.price&&this.gift.donor?.trim()&&this.gift.image?.trim()) {
           
    //this.gifts[this.findIndexById(this.gift.id)] = this.gift;
            if (this.gift.id) {
                if (this.gift.name?.trim()&&this.gift.price&&this.gift.donor?.trim()&&this.gift.image?.trim()&&this.unique(this.gift.name,this.gift.id)){
                this.giftService.update(this.gift).subscribe(data=> this.giftService.get().subscribe((data)=>{this.loadDemoData()}))
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Gift Updated',
                    life: 3000
                }) 
                this.gifts = [...this.gifts];
                this.giftDialog = false;
               new Gift()};
               
            } else {
                if(this.unique(this.gift.name,-1)){
                this.gift.id = 0;
               this.gift.lucky=new User()
                this.giftService.add(this.gift).subscribe(data=> this.giftService.get().subscribe((data)=>{this.loadDemoData()}))
                
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Gift Created',
                    life: 3000
                }) 
                this.gifts = [...this.gifts];
             this.giftDialog = false;
            new Gift()};
                
            }
    
           
            }
            
    
        
    }

    findIndexById(id: Number): number {
        // let index = -1;
        // for (let i = 0; i < this.products.length; i++) {
        //     if (this.products[i].id === id) {
        //         index = i;
        //         break;
        //     }
        // }

        // return index;
        let index = -1;
        for (let i = 0; i < this.gifts.length; i++) {
            if (this.gifts[i].id === id) {
                index = i;
                break;
            }
        }

        return index;
    }

    
    loadDemoData() {
      this.giftService.get().subscribe((data) => {
          this.gifts = data;
          // this.cd.markForCheck();
      });}
      

    // getD(status: string) {
    //     switch (status) {
    //         case 'INSTOCK':
    //             return 'success';
    //         case 'LOWSTOCK':
    //             return 'warning';
    //         case 'OUTOFSTOCK':
    //             return 'danger';
    //     }
    // }
    lattory(gift:Gift){
      this.giftUserService.lattory(gift.id).subscribe((data)=>{gift.lucky.firstName=data.firstName})

    }
    lattoryGifts(){
        this.giftUserService.lattoryGifts().subscribe((data)=>{this.loadDemoData()})
        this.flag=true
        
  
      }
    unique(name:string,id:number):boolean{
        for (let i = 0; i < this.gifts.length; i++) {
            if (id==this.gifts[i].id&&id>-1) {
                continue;
            }
            else if(this.gifts[i].name==name){
               
                    this.flagunique=true
               
               return false

            }
            
        }

        return true
    }
}


