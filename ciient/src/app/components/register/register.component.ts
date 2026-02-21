import { Component,Injectable,inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import{FloatLabel} from 'primeng/floatlabel';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FloatLabelModule } from 'primeng/floatlabel';
import { PasswordModule } from 'primeng/password';
import { InputMaskModule } from 'primeng/inputmask';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { ActivatedRoute, Router, RouterLinkActive, RouterModule, RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-register',
  standalone: true,
  imports: [InputTextModule,ReactiveFormsModule,PasswordModule,FormsModule,HttpClientModule,FloatLabelModule,InputMaskModule,ButtonModule,CalendarModule,HttpClientModule,RouterOutlet,RouterModule,RouterLinkActive],
  providers:[UserService],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  value: string | undefined;
  value1: string | undefined;
  value2: string | undefined;
  value3: string | undefined;
  value4: string | undefined;
  value5: string | undefined;
  value6: string | undefined;
  
  flag:boolean=false
  
  router: Router = inject(Router);
    activatedRoute: ActivatedRoute = inject(ActivatedRoute);
userService=inject(UserService)
listUser:User[]=[]//this.giftService.get().subscribe((data)=>this.listGift=data)
frmUser: FormGroup=new FormGroup({name:new FormControl(),donor:new FormControl(),price:new FormControl()});
 ngOnInit(){
 
    
    this.frmUser= new FormGroup({ //,uniqueValidator(this.listGift,'id',-1)
      firstName: new FormControl( '', [Validators.required]),//,uniqueValidator(this.listGift,'name',-1)
      lastName: new FormControl('', [Validators.required]),
      // email: new FormControl('', [Validators.required,Validators.email]),
      address: new FormControl('', [Validators.required]),
      phone: new FormControl('', [Validators.required])
     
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
  // add(gift:Gift | undefined){
  //   if(gift){
  //     this.giftService.add(gift).subscribe(data=> this.giftService.get().subscribe((data)=>this.listGift=data))
    
      
  //   }
  // }
  register(){
    let user:User=new User()
    user.phone=this.frmUser.controls['phone'].value;
    user.firstName=this.frmUser.controls['firstName'].value;
    user.lastName=this.frmUser.controls['lastName'].value;
    // user.email=this.frmUser.controls['email'].value;
    user.address=this.frmUser.controls['address'].value
    this.userService.register(user).subscribe(data=>{sessionStorage.setItem('user',JSON.stringify(data))})

     this.frmUser.reset();
    this.setFlag();
      console.log(this.listUser);
      this.router.navigate(['credit-card/'], {relativeTo: this.activatedRoute.parent})
  }
  
}
