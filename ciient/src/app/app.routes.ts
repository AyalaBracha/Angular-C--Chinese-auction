
import { Routes } from '@angular/router';
import { TableGiftComponent } from './components/table-gift/table-gift.component';


import { ShowComponent } from './components/show/show.component';
import { LayoutComponent } from './components/layout/layout.component';
import { ChartComponent } from './components/chart/chart.component';
import { TableDonorComponent } from './components/table-donor/table-donor.component';
import { RegisterComponent } from './components/register/register.component';
import { CraditCardComponent } from './components/cradit-card/cradit-card.component';

export const routes: Routes = [
    {path:'',component:LayoutComponent,children:[
    {path:'',redirectTo:'showGift',pathMatch:'full'},
    {path:'showGift',component:ShowComponent,pathMatch:'full'},
    {path:'chart',component:ChartComponent,pathMatch:'full'},
    {path:'tableGift',component:TableGiftComponent,pathMatch:'full'},
    {path:'tableDonor',component:TableDonorComponent,pathMatch:'full'},
    {path:'register',component:RegisterComponent,pathMatch:'full'},
    {path:'credit-card',component:CraditCardComponent,pathMatch:'full'}
    ]},
];

