import { FormControl, FormGroup } from '@angular/forms';

export interface ListingForm {
    general: FormGroup<GeneralInfoForm>;
    details: FormGroup<DetailsForm>;
}

export interface GeneralInfoForm {
    description: FormControl<string>;
    type: FormControl<string>;
    price: FormControl<number>;
}

export interface DetailsForm {
    content: FormControl<string>;
}
