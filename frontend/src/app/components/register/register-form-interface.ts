import { FormControl, FormGroup, FormArray } from "@angular/forms";
export interface UserForm {
    readonly username: FormControl<string|null>
    readonly email: FormControl<string | null>;
    readonly password: FormControl<string | null>;
    readonly date: FormControl<Date | null>;
}
export interface PhonesForm{
    readonly country: FormControl<string|null>;
    readonly phone_number: FormControl<string | null>;
}
export interface RegisterForm{
    readonly user: FormGroup<UserForm>;
    readonly phones: FormArray<FormGroup<PhonesForm>>;
}