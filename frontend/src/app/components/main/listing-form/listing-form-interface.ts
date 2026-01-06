import { FormControl, FormGroup } from '@angular/forms';

export interface ListingForm {
    readonly general: FormGroup<GeneralInfoForm>;
    readonly details: FormGroup<DetailsForm>;
}

export interface GeneralInfoForm {
    readonly description: FormControl<string>;
    readonly type: FormControl<string>;
    readonly price: FormControl<number>;
}

export interface DetailsForm {
    readonly content: FormControl<string>;
}
