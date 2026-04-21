import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent implements OnInit {

  form: any;

  constructor(private fb: FormBuilder, private router: Router, private auth: Auth) {}

  ngOnInit() {
    this.form = this.fb.group({
      email:[''],
      password:['']
    });
  }

  login(){
    this.auth.login(this.form.value)
    .subscribe((res:any)=>{
      localStorage.setItem('token', res.token);
      this.router.navigate(['/dashboard']);
    });
  }
}