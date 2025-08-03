import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../services/authentication/auth.service'; // neu: kombiniert Login/Token
import { Router } from '@angular/router';


@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './misa-auth.component.html',
  styleUrl: './misa-auth.component.css'
})
export class MisaAuthComponent implements OnInit {
  authForm!: FormGroup;
  isLoginMode = true;
  errMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      repassword: ['', Validators.required]
    });
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    this.errMessage = '';
  }

 onSubmit() {
  const { username, password, repassword } = this.authForm.value;
  this.successMessage = '';
  this.errMessage = '';

  if (this.isLoginMode) {
    this.authService.login(username, password).subscribe({
      next: (res) => {
        console.log('✅ Login erfolgreich', res); // Debug
        this.successMessage = 'Login erfolgreich!';
        this.router.navigate(['/misa-view-cs']);
      },
      error: (err) => {
        if (err.status === 400) {
          this.errMessage = 'Ungültige Eingaben (400)';
        } else {
          this.errMessage = `Fehler beim Login (${err.status})`;
        }
      }
    });
  } else {
    this.authService.register(username, password, repassword).subscribe({
      next: (res) => {
        this.successMessage = 'Registrierung erfolgreich!';
        this.router.navigate(['/misa-view-cs']);
      },
      error: (err) => {
        if (err.status === 400) {
          this.errMessage = 'Fehlerhafte Registrierung (400)';
        } else if (err.status === 409 || err.error?.code === 11000) {
          this.errMessage = 'Benutzer existiert bereits!';
        } else {
          this.errMessage = `Registrierung fehlgeschlagen (${err.status})`;
        }
      }
    });
  }
}
}
