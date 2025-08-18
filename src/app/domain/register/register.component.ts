import { ChangeDetectionStrategy, Component, DestroyRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { ValidatorService } from '../../core/services/validator.service';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-register',
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent { 
  form: FormGroup;
  validForm: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private validatorService: ValidatorService,
    private destroyRef: DestroyRef,
    private userService: UserService
  ) {
    this.form = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, this.validatorService.passwordValidator()]]
    })
  }

  registerUser(): void {

  }

}
