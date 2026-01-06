import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormGroup, ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { LoginForm } from './login-form-interface';
import { MatIconModule } from '@angular/material/icon';
import { ToastService } from '../../services/toast.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, MatIconModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  public showPassword: boolean = false;

  private authService = inject(AuthService);
  private router = inject(Router);
  private toastService = inject(ToastService);
  
  public loginForm = new FormGroup<LoginForm>({
    email: new FormControl<string | null>('', [Validators.required, Validators.email]),
    password: new FormControl<string | null>('', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/)])
  });
  public submit(): void {
    if (this.loginForm.valid) {
      const formValue = this.loginForm.getRawValue();
      this.authService.login({
        email: formValue.email ?? '',
        password: formValue.password ?? ''
      }).subscribe({
        next: (response) => {
          localStorage.setItem('accessToken', response.accessToken);
          this.toastService.success('Zalogowano pomyślnie!');
          void this.router.navigate(['/']);
        },
        error: (err: HttpErrorResponse) => {
          if (!err.status || err.status === 0) {
            // Błąd połączenia z backendem
            this.toastService.error('Nie można połączyć się z serwerem.');
          } else if (err.status === 400) {
            // Błąd autoryzacji
            this.toastService.error('Błędny email lub hasło.');
          } else if (err.status === 500) {
            // Błąd serwera
            this.toastService.error('Wystąpił błąd serwera. Spróbuj ponownie później.');
          } else {
            // Inne błędy
            this.toastService.error('Wystąpił błąd podczas logowania. Spróbuj ponownie.');
          }
        }
      });
    }
    else {
      this.loginForm.markAllAsTouched();
    }
  }
  public togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
