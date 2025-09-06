import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule, FormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { ValidatorService } from '../../core/services/validator.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserLoginRequestInterface } from '../../core/data/interface/request/user-login-request.interface';
import { UserInterface, UserResponseInterface } from '../../core/data/interface/response/user-response.interface';


@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  form: FormGroup;
  validForm: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private validatorService: ValidatorService,
    private destroyRef: DestroyRef,
    private userService: UserService
  ) {
    this.form = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', [Validators.required, this.validatorService.passwordValidator()]]
    })
  }

  ngOnInit(): void {
    this.subscribeEvents()
  }

  subscribeEvents(): void {
    this.form.statusChanges
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(() => {
      this.validForm = this.form.valid;
    })
  }

  loginUser(): void {
    // if (this.validForm) {
    //   const userRequest: UserLoginRequestInterface = {
    //     username: this.form.value.username,
    //     password: this.form.value.password
    //   }

    //   this.userService.loginUser(userRequest).then( (response: UserResponseInterface)=> {
    //     if (response.code == 0) {
    //       console.log(response)
    //       const user: UserInterface = response.user;
    //       this.userService.loginUser(user);
    //     }
    //     else if (response.code == 1) {
    //       this.form.get('password')?.setErrors({'incorrectPassword': true});
    //     }
    //     else if (response.code == 2) {
    //       this.form.get('username')?.setErrors({'userNotFound': true});

    //     }
    //   })
    //   .finally( () => {
    //     this.loadingService.hide();
    //   })
    
  }

}
