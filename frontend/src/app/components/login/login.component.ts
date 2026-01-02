import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormGroup, ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { LoginForm } from './login-form-interface';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatIconModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  showPassword: boolean = false;

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    this.loginForm.valueChanges.subscribe(val => console.log(val));
  }
  loginForm: FormGroup<LoginForm> = new FormGroup({
    email: new FormControl<string | null>('', [Validators.required, Validators.email]),
    password: new FormControl<string | null>('', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/)])
  });
  submit() {
    if (this.loginForm.valid) {
      console.log('Formularz poprawny:', this.loginForm.value);
      this.authService.login(this.loginForm.value).subscribe({
        next: (response) => {
          console.log('Logowanie powiodło się', response);
          localStorage.setItem('accessToken', response.accessToken);
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error('Logowanie nie powiodło się', err);
        }
      });
    }
    else {
      console.log('Formularz niepoprawny!');
      this.loginForm.markAllAsTouched();
    }
  }
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
}
