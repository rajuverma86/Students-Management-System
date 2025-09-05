import { Component, OnInit } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  title = 'Student';
  constructor(private cd:ChangeDetectorRef){};
    isLoggedIn:boolean=false;
    isCollapsed:boolean=false;
   ngOnInit(): void {   {
    this.checkLoginState();

   }
  
   }
   toggleSidebar()
   {
    this.isCollapsed=!this.isCollapsed;

   }
   checkLoginState()
   {
 const stored = sessionStorage.getItem("student");
   
    this.isLoggedIn=!!stored;
    this.cd.detectChanges();
   
   }
  
  
}
