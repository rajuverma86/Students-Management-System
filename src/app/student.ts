import { NgClass } from "@angular/common";
import { Address } from "./address";

export class Student {
   
    name:string="";
    course:string="";
    age:number=0;
    password:string="";
    email:string="";
    mobile_no:string="";
    addresses:Address[]=[];

}
