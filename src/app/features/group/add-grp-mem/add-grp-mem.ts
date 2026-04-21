import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-grp-mem',
  imports: [FormsModule],
  templateUrl: './add-grp-mem.html',
  styleUrl: './add-grp-mem.css',
})
export class AddGrpMem {
groupName: string = '';
  newUserName: string = '';
  description: string = '';

  users: string[] = [];
  desc:string[] =[];

  maxUsers: number = 10; // 🔥 Restriction limit

  addUser() {
    if (!this.newUserName.trim()) return;

    if (this.users.length < this.maxUsers) {
      this.users.push(this.newUserName.trim());
      this.desc.push(this.description.trim());
      this.newUserName = '';
      this.description = '';
    }
  }

  removeUser(index: number) {
    this.users.splice(index, 1);
    this.desc.splice(index, 1);
  }

  isLimitReached(): boolean {
    return this.users.length >= this.maxUsers;
  }
}
