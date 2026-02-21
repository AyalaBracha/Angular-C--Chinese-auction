import { Gift } from "./gift.model";

export class Donor{
    public  id : number=0;
    public firstName: string = '';
    public lastName: string = '';
    public adress: string = '';
    public tz:string='';
    public gifts!:Gift[]
    }