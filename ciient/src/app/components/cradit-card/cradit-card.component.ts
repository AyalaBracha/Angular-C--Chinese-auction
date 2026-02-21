// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-cradit-card',
//   standalone: true,
//   imports: [],
//   templateUrl: './cradit-card.component.html',
//   styleUrl: './cradit-card.component.css'
// })
// export class CraditCardComponent {

// }
import { Component,Injectable,inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import{FloatLabel} from 'primeng/floatlabel';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FloatLabelModule } from 'primeng/floatlabel';
import { PasswordModule } from 'primeng/password';
import { InputMaskModule } from 'primeng/inputmask';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { GiftUserService } from '../../services/gift-user.service';
import { CommonModule } from '@angular/common';
import { Gift } from '../../models/gift.model';
import { GiftCart } from '../../models/giftCart.model';
import { ObjectUnsubscribedError } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';



@Component({
  selector: 'app-cradit-card',
  standalone: true,
  imports: [InputTextModule,ReactiveFormsModule,PasswordModule,FormsModule,HttpClientModule,FloatLabelModule,InputMaskModule,ButtonModule,CalendarModule,CommonModule],
  providers:[GiftUserService],
  templateUrl: './cradit-card.component.html',
 
})
export class CraditCardComponent {
  value6: string | undefined;
  value7: string | undefined;
  value8: string | undefined;
  minDate: Date | undefined;
  
  date: Date[] | undefined;
  gifts !:GiftCart []
user !:Number
router: Router = inject(Router);
    activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  giftUserService=inject(GiftUserService)
  messageService=inject(MessageService)
frmpay: FormGroup=new FormGroup({name:new FormControl(),donor:new FormControl(),price:new FormControl()});
 ngOnInit(){
  let today = new Date();
  let month = today.getMonth();
  let year = today.getFullYear();
    this.minDate = new Date();
    this.minDate.setMonth(month+1);
    this.minDate.setFullYear(year);
    this.frmpay= new FormGroup({ 
      number: new FormControl('', [Validators.required]),
      date: new FormControl('', [Validators.required]),
      code: new FormControl('', [Validators.required])
     }) 
  }

//   setFlag(){
// this.flag=!this.flag
//   }
  // add(gift:Gift | undefined){
  //   if(gift){
  //     this.giftService.add(gift).subscribe(data=> this.giftService.get().subscribe((data)=>this.listGift=data))
    
      
  //   }
  // }
  showSuccess() {
    this.messageService.add({ severity: 'success', summary: 'Success', detail: 'the payment sucseess you add to the lottery \n תזכו למצוות' });
}
  send(){
var temp=sessionStorage.getItem('buyer')
if(temp!=null)
this.gifts=JSON.parse(temp)
var user=sessionStorage.getItem('user')
if(user!=null)
this.user=parseInt(user)

    this.giftUserService.pay(this.gifts,this.user).subscribe({
    next:()=>{
      this.showSuccess()
      sessionStorage.setItem("buyer",JSON.stringify([]))
      sessionStorage.setItem("user",JSON.stringify([]))
      this.frmpay.reset();
      this.router.navigate(['showGift/'], {relativeTo: this.activatedRoute.parent})
    },
     error:(error)=>{
     this.showError()
     
    }})
       
  }
  showError() {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'the buy faild try again' });
        this.frmpay.reset();
    }
}

