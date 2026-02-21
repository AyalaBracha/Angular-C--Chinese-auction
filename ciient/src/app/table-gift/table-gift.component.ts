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

import { ChangeDetectorRef, Component, OnInit, ViewChild, inject } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
 
//import { Product } from '@/domain/product';
//import { ProductService } from '@/service/productservice';
import { TableModule } from 'primeng/table';
import { Dialog } from 'primeng/dialog';
import { Ripple } from 'primeng/ripple';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { InputTextModule } from 'primeng/inputtext';

import { CommonModule } from '@angular/common';
import { FileUpload } from 'primeng/fileupload';

import { Tag } from 'primeng/tag';
import { RadioButton } from 'primeng/radiobutton';
import { Rating } from 'primeng/rating';
import { FormsModule } from '@angular/forms';
import { InputNumber } from 'primeng/inputnumber';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { Table } from 'primeng/table';
import { DropdownModule } from 'primeng/dropdown';

import { ActivatedRoute, Router } from '@angular/router';
import { GiftService } from '../services/gift.service';
import { Gift } from '../models/gift.model';

interface Column {
    field: string;
    header: string;
    customExportHeader?: string;
}

interface ExportColumn {
    title: string;
    dataKey: string;
}

@Component({
  selector: 'app-table-gift',

  templateUrl: './table-gift.component.html',
 standalone: true,
    imports: [TableModule, Ripple, ToastModule, ToolbarModule,InputTextModule, CommonModule, DropdownModule, InputTextModule, FormsModule, IconFieldModule, InputIconModule,ButtonModule],
    providers: [MessageService, ConfirmationService, GiftService],
    styles: [
        `:host ::ng-deep .p-dialog .gift-image {
            width: 150px;
            margin: 0 auto 2rem auto;
            display: block;
        }`
    ]
})
export class TableGiftComponent implements OnInit{
    giftDialog: boolean = false;

    gifts!: Gift[];

    gift!: Gift;

    selectedGifts!: Gift[] | null;

    submitted: boolean = false;

    statuses!: any[];

    @ViewChild('dt') dt!: Table;

    cols!: Column[];

    exportColumns!: ExportColumn[];
    router:Router=inject(Router)
    activatedRouter:ActivatedRoute=inject(ActivatedRoute)
    constructor(
        private GiftService: GiftService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService,
        private cd: ChangeDetectorRef
    ) {}
  ngOnInit(): void { this.loadDemoData();
    // throw new Error('Method not implemented.');
   
  }

    exportCSV() {
        this.dt.exportCSV();
    }

    loadDemoData() {
        this.gifts=[]
        this.GiftService.get().subscribe((data) => {
            this.gifts = data;
            this.cd.markForCheck();
        });

        // this.statuses = [
        //     { label: 'INSTOCK', value: 'instock' },
        //     { label: 'LOWSTOCK', value: 'lowstock' },
        //     { label: 'OUTOFSTOCK', value: 'outofstock' }
        // ];

        this.cols = [
            { field: 'id', header: 'Id', customExportHeader: 'Gift id' },
            { field: 'name', header: 'Name' },
            { field: 'price', header: 'Price' },
            { field: 'donor', header: 'Donor' },
            { field: 'image', header: 'Image' },
        ];

        this.exportColumns = this.cols.map((col) => ({ title: col.header, dataKey: col.field }));
    }

    openNew() {
        this.gift = new Gift();
        this.submitted = false;
        this.giftDialog = true;
        // this.router.navigate(['add/'],{relativeTo:this.activatedRouter.parent})
    }

    editGift(gift: Gift) {
        this.gift = { ...gift };
        this.giftDialog = true;
    }

    // deleteSelectedGifts() {
    //     // this.GiftService.delete(id).subscribe((data) => {
    //     //     this.selectedGifts = data;
    //     //     this.cd.markForCheck();
    //     // });
    //     this.confirmationService.confirm({
    //         message: 'Are you sure you want to delete the selected gifts?',
    //         header: 'Confirm',
    //         icon: 'pi pi-exclamation-triangle',
    //         accept: () => {
    //             this.gifts = this.gifts.filter((val) => !this.selectedGifts?.includes(val));
    //             this.selectedGifts = null;
    //             // this.GiftService.delete(id).subscribe(data=> this.GiftService.get().subscribe((data)=>this.selectedGifts=data))
    //             this.messageService.add({
    //                 severity: 'success',
    //                 summary: 'Successful',
    //                 detail: 'Gifts Deleted',
    //                 life: 3000
    //             });
    //         }
    //     });
    //     console.log(this.selectedGifts);
        
    // }

    hideDialog() {
        this.giftDialog = false;
        this.submitted = false;
    }

    deleteGift(gift: Gift) {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete ' + gift.name + '?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
               this.GiftService.delete(gift.id).subscribe(data=> {this.loadDemoData()})
               new Gift()
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Gift Deleted',
                    life: 3000
                });
            }
        });
    }

    findIndexById(id: number): number {
        let index = -1;
        for (let i = 0; i < this.gifts.length; i++) {
            if (this.gifts[i].id === id) {
                index = i;
                break;
            }
        }

        return index;
    }

    // createId(): string {
    //     let id = '';
    //     var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    //     for (var i = 0; i < 5; i++) {
    //         id += chars.charAt(Math.floor(Math.random() * chars.length));
    //     }
    //     return id;
    // }

    // getSeverity(status: string) {
    //     switch (status) {
    //         case 'INSTOCK':
    //             return 'success';
    //         case 'LOWSTOCK':
    //             return 'warning';
    //         case 'OUTOFSTOCK':
    //             return 'danger';
    //     }
    // }
    saveGift() {
        this.submitted = true;
    
        if (this.gift.name?.trim()&&this.gift.donor?.trim()&&this.gift.price) {
            this.GiftService.update(this.gift).subscribe(data=> this.GiftService.get().subscribe((data)=>{this.loadDemoData()}))
    //this.gifts[this.findIndexById(this.gift.id)] = this.gift;
            if (this.gift.id) {
                
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Gift Updated',
                    life: 3000
                });
            } else {
                this.gift.id = 0;
                this.gift.image = 'gift-placeholder.svg';
                this.GiftService.add(this.gift).subscribe(data=> this.GiftService.get().subscribe((data)=>{this.loadDemoData()}))
                
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Gift Created',
                    life: 3000
                });
            }
    
            this.gifts = [...this.gifts];
            this.giftDialog = false;
            new Gift()
        }
    }
}

