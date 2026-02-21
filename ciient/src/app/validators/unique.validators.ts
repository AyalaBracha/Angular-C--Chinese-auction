import { AbstractControl, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { Gift } from "../models/gift.model";
import { GiftService } from "../services/gift.service";
import { inject } from "@angular/core";

export function uniqueValidator(listGift:Gift[],check:string,i:number):ValidatorFn {
return (control:AbstractControl) : ValidationErrors | null=> {
    let value = control.value
    if(!value)
    return null
for (let index = 0; index < listGift.length; index++) {
    if(index!=i){
    if(check=='name') 
    if(listGift[index].name==value) 
    return {unique:'Duplicate name'}
    if(check=='id') 
    if(listGift[index].id==value) 
    return {unique:'Duplicate id'} 
}}

return null

}
}
