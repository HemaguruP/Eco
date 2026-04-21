import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from "../../../shared/sidebar/sidebar";

@Component({
 selector:'app-log-commute',
 standalone:true,
 imports: [CommonModule, ReactiveFormsModule, SidebarComponent],
 templateUrl:'./log-commute.html'
})
export class LogCommuteComponent implements OnInit {

 form: any;

 constructor(private fb:FormBuilder){}

 ngOnInit() {
   this.form=this.fb.group({
     mode:['1'],
     miles:[''],
     date:['']
   });
 }

 save(){
   alert('Commute Logged!');
 }
}