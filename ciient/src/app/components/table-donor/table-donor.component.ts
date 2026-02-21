
import { Component, OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';

import { TagModule } from 'primeng/tag';
import { RatingModule } from 'primeng/rating';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';

import { ConfirmationService, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { TableRowCollapseEvent, TableRowExpandEvent } from 'primeng/table';
import { DonorService } from '../../services/donor.service';
import { Donor } from '../../models/donor.model';
import { Gift } from '../../models/gift.model';
import { GiftService } from '../../services/gift.service';
import { RouterLinkActive, RouterModule, RouterOutlet } from '@angular/router';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { DialogModule } from 'primeng/dialog';
import { RippleModule } from 'primeng/ripple';
import { ToolbarModule } from 'primeng/toolbar';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { FileUploadModule } from 'primeng/fileupload';
import { DropdownModule } from 'primeng/dropdown';
import { RadioButtonModule } from 'primeng/radiobutton';
import { InputNumberModule } from 'primeng/inputnumber';


@Component({
    selector: 'app-table-donor',
    templateUrl: './table-donor.component.html',
    standalone: true,
    imports: [FormsModule,ConfirmDialogModule,TableModule, TagModule, ToastModule, RatingModule, ButtonModule, CommonModule,RouterOutlet,
        HttpClientModule,CommonModule, DialogModule, RippleModule, ButtonModule, ToastModule, ToolbarModule, ConfirmDialogModule, InputTextModule, InputTextareaModule, FileUploadModule, DropdownModule, TagModule, RadioButtonModule, RatingModule, InputTextModule, FormsModule, InputNumberModule,RouterOutlet,RouterModule,RouterLinkActive
    ],
    providers: [DonorService,GiftService, MessageService,ConfirmationService]
})
export class TableDonorComponent implements OnInit{
    donors: Donor[]=[];
    donorsGifts:Donor[]=[]
    gifts!: Gift[];
    giftsSort!: Gift[];
    expandedRows = {};
    flagManager:number=0
    donorDialog: boolean = false;
    donorGift!:Donor
    donor!:Donor;
    i:number=1
    selectedDonors!: Gift[] | null;
    submitted: boolean = false;
    statuses!: any[];

    constructor(private confirmationService: ConfirmationService,private donorService: DonorService, private messageService: MessageService,private giftService: GiftService) {}

    ngOnInit() {
        var v=sessionStorage.getItem("manager")
        if(v!=null)
        this.flagManager=parseInt(v)
        this.donorService.get().subscribe((data) =>{ (this.donors = data)
            this.giftService.get().subscribe((data) =>{this.gifts = data
              for (let i = 0; i < this.donors.length; i++) {
                this.donors[i].gifts=[]
                this.gifts.map((gift)=>{if(gift.donor==this.donors[i].firstName)
                    this.donors[i].gifts.push(gift) 
                })
              }


            });});
        }
   

        
       
       
            
            
            //   this.donorGift=new DonorGift();
            //   this.donorGift.id=this.donors[i].id
            //   this.donorGift.firstName=this.donors[i].firstName
            //   this.donorGift.lastName=this.donors[i].lastName
            //   this.donorGift.adress=this.donors[i].adress
            //   this.donorGift.tz=this.donors[i].tz
            //   this.donorGift.gifts=[]
            //   for (let j = 0; j < this.gifts.length; j++) {
            //     if (this.gifts[j].donor==this.donorGift.firstName) {
            //         this.donorGift.gifts.push(this.gifts[j])
            //         console.log(this.donorGift.gifts);
                    
            //     }
                
            //   }
            //   this.donorsGifts.push(this.donorGift)
        // }
    
    loadDemoData(){
        this.donorService.get().subscribe((data) => (this.donors = data));
    }
    sortGift(name:string) {
        this.giftsSort = this.gifts.filter((gift) => (gift.donor==  name));
    }
   

    onRowExpand(event: TableRowExpandEvent) {
        this.messageService.add({ severity: 'info', summary: 'Donor Expanded', detail: event.data.name, life: 3000 });
    }

    onRowCollapse(event: TableRowCollapseEvent) {
        this.messageService.add({ severity: 'success', summary: 'Donor Collapsed', detail: event.data.name, life: 3000 });
    }
    openNew() {
       
        this.donor = new Donor();
        this.submitted = false;
        this.donorDialog = true;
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

    editDonor(donor:Donor) {
        // this.product = { ...product };
        // this.productDialog = true;
        this.donor = { ...donor };
        this.donorDialog = true;
    }

    deleteDonor(donor: Donor) {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete ' + donor.firstName + '?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
               this.donorService.delete(donor.id).subscribe(data=> {this.loadDemoData()})
                this.donor = new Donor();
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
            }
        });
        // this.confirmationService.confirm({
        //   message: 'Are you sure you want to delete ' + gift.name + '?',
        //   header: 'Confirm',
        //   icon: 'pi pi-exclamation-triangle',
        //   accept: () => {
        //      this.giftService.delete(gift.id).subscribe(data=> {this.loadDemoData()})
        //      new Gift()
        //       this.messageService.add({
        //           severity: 'success',
        //           summary: 'Successful',
        //           detail: 'Gift Deleted',
        //           life: 3000
        //       });
      //     }
      // });
    }

    hideDialog() {
       
        this.donorDialog = false;
        this.submitted = false;
    }

    saveDonor() {
        // this.submitted = true;

        // if (this.product.name?.trim()) {
        //     if (this.product.id) {
        //         this.products[this.findIndexById(this.product.id)] = this.product;
        //         this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
        //     } else {
        //         this.product.id = this.createId();
        //         this.product.image = 'product-placeholder.svg';
        //         this.products.push(this.product);
        //         this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Created', life: 3000 });
        //     }

        //     this.products = [...this.products];
        //     this.productDialog = false;
        //     this.product = {};
        // }
        this.submitted = true;
    
        if (this.donor.firstName?.trim()&&this.donor.lastName?.trim()&&this.donor.adress&&this.donor.tz) {
            this.donorService.update(this.donor).subscribe(data=> this.donorService.get().subscribe((data)=>{this.loadDemoData()}))
    //this.gifts[this.findIndexById(this.gift.id)] = this.gift;
            if (this.donor.id) {
                
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Gift Updated',
                    life: 3000
                });
            } else {
                this.donor.id = 0;
               
                this.donorService.add(this.donor).subscribe(data=> this.donorService.get().subscribe((data)=>{this.loadDemoData()}))
                
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Gift Created',
                    life: 3000
                });
            }
    
            this.donors = [...this.donors];
            this.donorDialog = false;
            new Gift()
        }
    }

    findIndexById(id: Number): number {
       
        let index = -1;
        for (let i = 0; i < this.gifts.length; i++) {
            if (this.gifts[i].id === id) {
                index = i;
                break;
            }
        }

        return index;
    }
}
