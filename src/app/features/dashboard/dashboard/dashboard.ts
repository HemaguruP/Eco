import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from "../../../shared/sidebar/sidebar";

@Component({
 selector:'app-dashboard',
 standalone:true,
 imports: [CommonModule, SidebarComponent],
 templateUrl:'./dashboard.html'
})
export class DashboardComponent {}