import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';

@Component({
 selector:'app-leaderboard',
 standalone:true,
 imports:[CommonModule,ReactiveFormsModule],
 templateUrl:'./leaderboard.html'
})
export class LeaderboardComponent {

 search = new FormControl('');

 users = [
  {name:'Guru',score:320},
  {name:'Arun',score:280},
  {name:'Vijay',score:250}
 ];

 filtered=this.users;

 ngOnInit(){
   this.search.valueChanges.pipe(
    debounceTime(400)
   ).subscribe(value=>{
     this.filtered=this.users.filter(x =>
      x.name.toLowerCase().includes((value||'').toLowerCase())
     );
   });
 }
}