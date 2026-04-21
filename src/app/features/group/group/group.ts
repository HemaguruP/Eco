import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
interface GroupDto {
  id: string;
  name: string;
  description?: string;
  memberCount: number;
  totalCarbonSavedLbs: number;
}
@Component({
  selector: 'app-group',
  imports: [RouterLink],
  templateUrl: './group.html',
  styleUrl: './group.css',
})
export class Group {
groups: GroupDto[] = [];
    

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<GroupDto[]>('https://localhost:5001/api/groups')
      .subscribe(data => {
        this.groups = data;
      });
  }
}
