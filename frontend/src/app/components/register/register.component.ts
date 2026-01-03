import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PhonesForm, RegisterForm, UserForm } from './register-form-interface';
import { ReactiveFormsModule, FormControl, FormGroup, Validators, FormArray } from '@angular/forms';
import { Countries } from './countries';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { dateValidator } from './validate_date';
import { ToastService } from '../../services/toast.service';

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
export class RegisterComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private router: Router,
    private toastService: ToastService
  ) { }

  ngOnInit(): void {
    this.registerForm.valueChanges.subscribe(val => console.log(val));
  }
  countries = Countries;
  showPassword: boolean = false;
  registerForm: FormGroup<RegisterForm> = new FormGroup({
    user: new FormGroup<UserForm>({
      username: new FormControl<string | null>('', [Validators.required, Validators.minLength(4),]),
      email: new FormControl<string | null>('', [Validators.required, Validators.email]),
      password: new FormControl<string | null>('', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/)]),
      date: new FormControl<Date | null>(null, [Validators.required, dateValidator()]),
    }),
    phones: new FormArray<FormGroup<PhonesForm>>([
      new FormGroup({
        country: new FormControl<string | null>('+48', Validators.required),
        phone_number: new FormControl<string | null>('', [Validators.required, Validators.pattern(/^\d{8,15}$/)]),
      })
    ], Validators.required)
  });
  submit() {
    if (this.registerForm.valid) {
      console.log('Formularz poprawny:', this.registerForm.value);
      //spłaszczenie tablicy
      const formValue = this.registerForm.value;
      const payload = {
        ...formValue.user,
        phones: formValue.phones
      };

      this.authService.register(payload).subscribe({
        next: (res) => {
          console.log('Rejestracja powiodła się', res);
          this.toastService.success('Konto zostało utworzone! Możesz się zalogować.');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error('Rejestracja nie powiodła się', err);
          this.toastService.error('Błąd rejestracji. Spróbuj użyć innego emaila.');
        }
      });
    }
    else {
      console.log('Formularz niepoprawny!');
      this.registerForm.markAllAsTouched();
    }
  }
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
  addNewPhoneNumber() {
    this.registerForm.controls.phones.setErrors(null);
    this.registerForm.controls.phones.push(
      new FormGroup({
        country: new FormControl<string | null>('+48', Validators.required),
        phone_number: new FormControl<string | null>('', [Validators.required, Validators.pattern(/^\d{8,15}$/)]),
      })
    )
  }
  deletePhoneNumber(index: number) {
    this.registerForm.controls.phones.removeAt(index)
  }

}
