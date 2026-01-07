import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, model, signal } from '@angular/core';
import { Field, form, maxLength, minLength, required, min, max, submit } from '@angular/forms/signals';
import { ErrorIcon } from '../shared/icons/error-icon';

interface FormData {
  name: string;
  description: string;
  age: number;
  quantity: number;
}
@Component({
  selector: 'app-form-signals',
  imports: [CommonModule, Field, ErrorIcon],
  templateUrl: './form-signals.html',
  styleUrl: './form-signals.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormSignals {

  FormModel = signal<FormData>({
    name: '',
    description: '',
    age: 0,
    quantity: 0,
  });

  FormSubmitted = form(this.FormModel, (path) => {
    required(path.name, { message: 'El nombre es requerido' });
    minLength(path.name, 3, { message: 'El nombre debe tener al menos 3 caracteres' });
    required(path.description, { message: 'La descripción es requerida' });
    required(path.age, { message: 'El año es requerido' });
    max(path.age, 80, { message: 'El año no debe exceder 3 dígitos' });
    min(path.age, 0, { message: 'El año no puede ser negativo' });
    required(path.quantity, { message: 'La cantidad es requerida' });
  });

  isFieldInvalid(fieldName: keyof FormData): boolean {
    const fieldSignal = this.FormSubmitted[fieldName]; // this.petForm.name() // age()
    if (!fieldSignal) return false;

    const field = fieldSignal();
    return field && field.touched() && field.errors().length > 0;
  }

  onSubmit(event: Event) {
    event.preventDefault();

    submit(this.FormSubmitted, async() => {
      console.log("Form Enviado");
      await new Promise((resolve) => setTimeout(resolve, 2000));
      this.onReset();
      
    })
    {
      console.log('Form Submitted', {model: this.FormModel(),
        form: this.FormSubmitted().value(),
        valid: this.FormSubmitted().valid(),
        invalid: this.FormSubmitted().invalid(),
      });
    }
  }

  onReset() {
    this.FormModel.set({
      name: '',
      description: '',
      age: 0,
      quantity: 0,
    });
    this.FormSubmitted().reset();
  }
}
