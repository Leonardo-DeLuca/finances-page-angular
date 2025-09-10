// FILE (CONFIRM-PASSWORD.VALIDATOR.TS) - Arquivo com validador customizado que compara a senha e a confirmação.
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// NOTE - Criado um ValidatorFn, função que recebe um AbstractControl (FormControl, FormGroup ou FormArray) e retorna um objeeto ValidationErrors ou null (sem erro).
export const confirmPasswordValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  // NOTE - Se ambos existes e são diferentes.
  if (password && confirmPassword && password.value !== confirmPassword.value) {
    // NOTE - Seta no confirmPassword o erro de mismatch preservando outros erros. Também retorna o erro no nível de grupo. fazendo com que o passwordForm(grupo) passe a ser inválido.
    confirmPassword.setErrors({ ...confirmPassword.errors, passwordMismatch: true });
    return { passwordMismatch: true };
  } else {
    // NOTE - Caso contrário, remover o erro mismatch se existia, o setErrors verifica se ainda há outros erros para manter ou limpar tudo (null).
    if (confirmPassword && confirmPassword.hasError('passwordMismatch')) {
      const errors = { ...confirmPassword.errors };
      delete errors['passwordMismatch'];
      confirmPassword.setErrors(Object.keys(errors).length > 0 ? errors : null);
    }
  }
  return null;
};