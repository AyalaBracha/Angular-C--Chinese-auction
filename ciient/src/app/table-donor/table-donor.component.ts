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
import { TextareaModule } from 'primeng/textarea';
import { CommonModule } from '@angular/common';
import { FileUpload } from 'primeng/fileupload';
import { SelectModule } from 'primeng/select';
import { Tag } from 'primeng/tag';
import { RadioButton } from 'primeng/radiobutton';
import { Rating } from 'primeng/rating';
import { FormsModule } from '@angular/forms';
import { InputNumber } from 'primeng/inputnumber';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { Table } from 'primeng/table';
import { DropdownModule } from 'primeng/dropdown';
import { DonorService } from '../../services/donor.service';
import { Donor } from '../../models/donor.model';
import { ActivatedRoute, Router } from '@angular/router';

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
  selector: 'app-table-donor',

templateUrl: './table-donor.component.html',
 standalone: true,
    imports: [TableModule, Dialog, Ripple, SelectModule, ToastModule, ToolbarModule, ConfirmDialog, InputTextModule, TextareaModule, CommonModule, FileUpload, DropdownModule, Tag, RadioButton, Rating, InputTextModule, FormsModule, InputNumber, IconFieldModule, InputIconModule,ButtonModule],
    providers: [MessageService, ConfirmationService, DonorService],
    styles: [
        `:host ::ng-deep .p-dialog .donor-image {
            width: 150px;
            margin: 0 auto 2rem auto;
            display: block;
        }`
    ]
})
export class TableDonorComponent implements OnInit{
  donorDialog: boolean = false;

    donors!: Donor[];

    donor!: Donor;

    selectedDonors!: Donor[] | null;

    submitted: boolean = false;

    statuses!: any[];

    @ViewChild('dt') dt!: Table;

    cols!: Column[];

    exportColumns!: ExportColumn[];
    router:Router=inject(Router)
    activatedRouter:ActivatedRoute=inject(ActivatedRoute)
    constructor(
        private DonorService: DonorService,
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
        this.DonorService.get().subscribe((data: Donor[]) => {
            this.donors = data;
            this.cd.markForCheck();
        });

        // this.statuses = [
        //     { label: 'INSTOCK', value: 'instock' },
        //     { label: 'LOWSTOCK', value: 'lowstock' },
        //     { label: 'OUTOFSTOCK', value: 'outofstock' }
        // ];

        this.cols = [
            { field: 'id', header: 'Id', customExportHeader: 'Donor id' },
            { field: 'firstName', header: 'FirstName' },
            { field: 'lastName', header: 'LastName' },
            { field: 'adress', header: 'Adress' },
            { field: 'tz', header: 'TZ' },
        ];

        this.exportColumns = this.cols.map((col) => ({ title: col.header, dataKey: col.field }));
    }

    openNew() {
        this.donor = new Donor();
        this.submitted = false;
        this.donorDialog = true;
        // this.router.navigate(['add/'],{relativeTo:this.activatedRouter.parent})
    }

    editDonor(donor: Donor) {
        this.donor = { ...donor };
        this.donorDialog = true;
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
        this.donorDialog = false;
        this.submitted = false;
    }

    deleteDonor(donor: Donor) {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete ' + donor.firstName + '?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
               this.DonorService.delete(donor.id).subscribe((data: any)=> {this.loadDemoData()})
               new Donor()
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Donor Deleted',
                    life: 3000
                });
            }
        });
    }

    findIndexById(id: number): number {
        let index = -1;
        for (let i = 0; i < this.donors.length; i++) {
            if (this.donors[i].id === id) {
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
    saveDonor() {
        this.submitted = true;
    
        if (this.donor.firstName?.trim()&&this.donor.tz?.trim()&&this.donor.lastName?.trim()&&this.donor.adress?.trim()) {
            this.DonorService.update(this.donor).subscribe((data: any)=> this.DonorService.get().subscribe((data: any)=>{this.loadDemoData()}))
    //this.gifts[this.findIndexById(this.gift.id)] = this.gift;
            if (this.donor.id) {
                
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Donor Updated',
                    life: 3000
                });
            } else {
                this.donor.id = 0;
                //this.gift.image = 'gift-placeholder.svg';
                this.DonorService.add(this.donor).subscribe((data: any)=> this.DonorService.get().subscribe((data: any)=>{this.loadDemoData()}))
                
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Donor Created',
                    life: 3000
                });
            }
    
            this.donors = [...this.donors];
            this.donorDialog = false;
            new Donor()
        }
    }
}


