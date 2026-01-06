import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function dateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const today = new Date();
    const enteredDate = new Date(control.value as string);

    if (enteredDate > today) {
      return { date: true };
    }

    return null;
  };
}
