import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PhonesForm, RegisterForm, UserForm } from './register-form-interface';
import { ReactiveFormsModule, FormControl, FormGroup, Validators, FormArray } from '@angular/forms';
import { COUNTRIES } from './countries';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { dateValidator } from './validate_date';
import { ToastService } from '../../services/toast.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatOptionModule, MatInputModule, MatIconModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  private authService: AuthService = inject(AuthService);
  private router: Router = inject(Router);
  private toastService: ToastService = inject(ToastService);

  public countries = COUNTRIES;
  public showPassword: boolean = false;
  public registerForm = new FormGroup<RegisterForm>({
    user: new FormGroup<UserForm>({
      username: new FormControl<string | null>('', [Validators.required, Validators.minLength(4),]),
      email: new FormControl<string | null>('', [Validators.required, Validators.email]),
      password: new FormControl<string | null>('', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/)]),
      date: new FormControl<Date | null>(null, [Validators.required, dateValidator()]),
    }),
    phones: new FormArray<FormGroup<PhonesForm>>([
      new FormGroup({
        country: new FormControl<string | null>('+48', Validators.required),
        phoneNumber: new FormControl<string | null>('', [Validators.required, Validators.pattern(/^\d{8,15}$/)]),
      })
    ], Validators.required)
  });
  public submit() : void{
    if (this.registerForm.valid) {
      //spłaszczenie tablicy
      const formValue = this.registerForm.getRawValue();
      const userData = formValue.user;
      const phonesData = formValue.phones;

      const payload = {
        username: userData.username ?? '',
        email: userData.email ?? '',
        password: userData.password ?? '',
        date: userData.date ? userData.date.toISOString() : new Date().toISOString(),
        phones: phonesData.map((phone) => ({
          country: phone.country ?? '',
          phoneNumber: phone.phoneNumber ?? ''
        }))
      };

      this.authService.register(payload).subscribe({
        next: (_res) => {
          this.toastService.success('Konto zostało utworzone! Możesz się zalogować.');
          void this.router.navigate(['/login']);
        },
        error: (err: HttpErrorResponse) => {
          if (!err.status || err.status === 0) {
            this.toastService.error('Nie można połączyć się z serwerem.');
          } else if (err.status === 400) {
            this.toastService.error('Email jest już zajęty. Spróbuj użyć innego adresu email.');
          } else if (err.status === 500) {
            this.toastService.error('Wystąpił błąd serwera. Spróbuj ponownie później.');
          } else {
            this.toastService.error('Błąd rejestracji. Spróbuj ponownie.');
          }
        }
      });
    }
    else {
      this.registerForm.markAllAsTouched();
    }
  }
  public togglePasswordVisibility() : void {
    this.showPassword = !this.showPassword;
  }
  public addNewPhoneNumber() : void {
    this.registerForm.controls.phones.setErrors(null);
    this.registerForm.controls.phones.push(
      new FormGroup({
        country: new FormControl<string | null>('+48', Validators.required),
        phoneNumber: new FormControl<string | null>('', [Validators.required, Validators.pattern(/^\d{8,15}$/)]),
      })
    );
  }
  public deletePhoneNumber(index: number) : void{
    this.registerForm.controls.phones.removeAt(index);
  }

}
