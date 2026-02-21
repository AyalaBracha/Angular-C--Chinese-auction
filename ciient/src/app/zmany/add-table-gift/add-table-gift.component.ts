// import { ChangeDetectorRef, Component } from '@angular/core';
// import { GiftService } from '../../services/gift.service';
// import { Gift } from '../../models/gift.model';
// import { ConfirmationService, MessageService } from 'primeng/api';
// import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
// import { ConfirmationService, MessageService } from 'primeng/api';
 
//import { Product } from '@/domain/product';
//import { ProductService } from '@/service/productservice';
// import { TableModule } from 'primeng/table';
// import { Dialog } from 'primeng/dialog';
// import { Ripple } from 'primeng/ripple';
// import { ButtonModule } from 'primeng/button';
// import { ToastModule } from 'primeng/toast';
// import { ToolbarModule } from 'primeng/toolbar';
// import { ConfirmDialog } from 'primeng/confirmdialog';
// import { InputTextModule } from 'primeng/inputtext';
// import { TextareaModule } from 'primeng/textarea';
// import { CommonModule } from '@angular/common';
// import { FileUpload } from 'primeng/fileupload';
// import { SelectModule } from 'primeng/select';
// import { Tag } from 'primeng/tag';
// import { RadioButton } from 'primeng/radiobutton';
// import { Rating } from 'primeng/rating';
// import { FormsModule } from '@angular/forms';
// import { InputNumber } from 'primeng/inputnumber';
// import { IconFieldModule } from 'primeng/iconfield';
// import { InputIconModule } from 'primeng/inputicon';
// import { Table } from 'primeng/table';
// import { DropdownModule } from 'primeng/dropdown';
// import { GiftService } from '../../services/gift.service';
// import { Gift } from '../../models/gift.model';
// import { ConfirmationService, MessageService } from 'primeng/api';
// import { Component, ChangeDetectorRef } from '@angular/core';

// @Component({
//   selector: 'app-add-table-gift',
//   standalone: true,
//   imports: [TableModule, Dialog, Ripple, SelectModule, ToastModule, ToolbarModule, ConfirmDialog, InputTextModule, TextareaModule, CommonModule, FileUpload, DropdownModule, Tag, RadioButton, Rating, InputTextModule, FormsModule, InputNumber, IconFieldModule, InputIconModule,ButtonModule],
//   templateUrl: './add-table-gift.component.html',
//   styleUrl: './add-table-gift.component.css'
// })
// export class AddTableGiftComponent {
//   constructor(
//     private GiftService: GiftService,
//     private messageService: MessageService,
//     private confirmationService: ConfirmationService,
//     private cd: ChangeDetectorRef
// ) {}
// giftDialog: boolean = false;
// gift!: Gift;
// submitted: boolean = false;
// gifts!: Gift[];

//   saveGift() {
//     this.submitted = true;

//     if (this.gift.name?.trim()) {
//         this.GiftService.update(this.gift).subscribe(data=> this.GiftService.get().subscribe((data)=>{ }))
// //this.gifts[this.findIndexById(this.gift.id)] = this.gift;
//         if (this.gift.id) {
            
//             this.messageService.add({
//                 severity: 'success',
//                 summary: 'Successful',
//                 detail: 'Gift Updated',
//                 life: 3000
//             });
//         } else {
//             this.gift.id = 0;
//             //this.gift.image = 'gift-placeholder.svg';
//             this.GiftService.add(this.gift).subscribe(data=> this.GiftService.get().subscribe((data)=>{}))
            
//             this.messageService.add({
//                 severity: 'success',
//                 summary: 'Successful',
//                 detail: 'Gift Created',
//                 life: 3000
//             });
//         }

//         this.gifts = [...this.gifts];
//         this.giftDialog = false;
//         new Gift()
//     }
// }

// }
