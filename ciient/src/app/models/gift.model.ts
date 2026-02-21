import { User } from "./user.model";

export class Gift{
public  id : number=0;
public name: string = '';
public donor: string = '';
public price: number = 10;
public image:string='';
public lucky!:User;
}