// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-layout',
//   standalone: true,
//   imports: [],
//   templateUrl: './layout.component.html',
//   styleUrl: './layout.component.css'
// })
// export class LayoutComponent {

// }
import { Component, OnInit, inject } from '@angular/core';
import { MenuItem, MessageService } from 'primeng/api';
import { Router, RouterLinkActive, RouterModule } from '@angular/router';
import { TabMenuModule } from 'primeng/tabmenu';
import { CommonModule } from '@angular/common';
import{RouterOutlet} from '@angular/router'
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { UserService } from '../../services/user.service';
import { ActivatedRoute } from '@angular/router';
import { Toast, ToastModule } from 'primeng/toast';
import { FormsModule, NgForm } from '@angular/forms';
@Component({
    selector: 'app-layout',
    templateUrl: './layout.component.html',
    standalone: true,
    imports: [ToastModule,TabMenuModule, CommonModule,RouterOutlet,RouterModule,RouterLinkActive,DialogModule, ButtonModule, InputTextModule,FormsModule],
    providers: [MessageService],
    styleUrl:'./layout.component.css'
})
export class LayoutComponent implements OnInit {
    items: MenuItem[] | undefined;
    item: MenuItem[] | undefined;
    items2: MenuItem[] | undefined;
    visible: boolean = false;
manager:string[]=[]
Password:string=""
UserName:string=""
flagManager:number=0
router: Router = inject(Router);
  activatedRoute: ActivatedRoute = inject(ActivatedRoute);
    showDialog() {
        this.visible = true;
    }
    constructor(private userService: UserService,private messageService: MessageService) {}

    ngOnInit() {
        var v=sessionStorage.getItem("manager")
            if(v!=null)
            this.flagManager=parseInt(v)
            this.items = [
                { label: 'home', icon: 'pi pi-home', route: '/showGift' },
                { label: 'cart', icon: 'pi pi-shopping-cart', route: '/chart' },
                { label: 'manager', icon: 'pi pi-user'},
               
            ];
            this.items2=[
                { label: 'home', icon: 'pi pi-home', route: '/showGift' },
                { label: 'cart', icon: 'pi pi-shopping-cart', route: '/chart' },
                { label: 'manageGift', icon: 'pi pi-pencil', route: '/tableGift' },
                { label: 'manageDonors', icon: 'pi pi-pencil', route: '/tableDonor' },
                { label: 'logOut', icon: 'pi pi-user'}
               ]
               if(this.flagManager==1)
               this.item=this.items2
            else
            this.item=this.items
       
    }
  
    send(userName:string,password:string){
    this.manager=[userName,password]
    this.userService.manager(this.manager).subscribe({
        next: () => {
            
            this.visible = false;
            sessionStorage.setItem("manager",JSON.stringify(1))
            var v=sessionStorage.getItem("manager")
            if(v!=null)
            this.flagManager=parseInt(v)
        this.item=this.items2
                
                    }, 
        error: (error) => {
        console.error('you dont the manager:', error);
        this.visible = false;
        this.showError()
        this.router.navigate(['showGift/'], {relativeTo: this.activatedRoute.parent}) } 
    })
    this.Password=""
    this.UserName=""
    }
    
    showError() {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'You not the manager' });
    }
    logOut(){
       
        sessionStorage.setItem("manager",JSON.stringify(0))
      
       
        var v=sessionStorage.getItem("manager")
        if(v!=null)
        this.flagManager=parseInt(v)
        this.item=this.items
        this.router.navigate(['/showGift'], {relativeTo: this.activatedRoute.parent}) 

    }
}

