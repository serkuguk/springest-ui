import {Component} from '@angular/core';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {FormControl, Validators} from '@angular/forms';
import {FormFieldComponent} from 'springest/form-field';
import {BasicInputComponent} from './basic-input.component';

@Component({
  imports: [FormFieldComponent, BasicInputComponent],
  template: `
    <app-form-field [field]="control" label="Email" [showLabel]="true" [submitted]="true">
      <app-basic-input [floatLabel]="false" placeholder="Your email" />
    </app-form-field>
  `,
})
class PlainFieldHost {
  readonly control = new FormControl('', Validators.required);
}

describe('BasicInputComponent', () => {
  let fixture: ComponentFixture<BasicInputComponent<string | number | null>>;
  beforeEach(() => {
    TestBed.configureTestingModule({imports: [BasicInputComponent]});
    fixture = TestBed.createComponent(BasicInputComponent);
    fixture.detectChanges();
  });

  it('emits input changes and marks blur as touched', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    const changed = jest.fn();
    const touch = jest.fn();
    const touchedChange = jest.fn();
    fixture.componentInstance.changed.subscribe(changed);
    fixture.componentInstance.touch.subscribe(touch);
    fixture.componentInstance.touched.subscribe(touchedChange);
    input.value = 'Pasted value';
    input.dispatchEvent(new Event('input'));
    expect(fixture.componentInstance.value()).toBe('Pasted value');
    expect(changed).toHaveBeenCalledWith('Pasted value');
    input.dispatchEvent(new Event('blur'));
    expect(fixture.componentInstance.touched()).toBe(true);
    expect(touch).toHaveBeenCalledTimes(1);
    expect(touchedChange).toHaveBeenCalledWith(true);
  });

  it('uses native numeric values and returns null for an empty or invalid number', () => {
    fixture.componentRef.setInput('type', 'number');
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = '42.5';
    input.dispatchEvent(new Event('input'));
    expect(fixture.componentInstance.value()).toBe(42.5);
    for (const value of ['', 'invalid']) {
      input.value = value;
      input.dispatchEvent(new Event('input'));
      expect(fixture.componentInstance.value()).toBeNull();
    }
  });

  it('forwards native attributes and associates the label with the input', () => {
    for (const [name, value] of Object.entries({type: 'email', inputId: 'email', label: 'Email', readonly: true, disabled: true, autocomplete: 'email', lang: 'ru', spellcheck: false, ariaDescribedBy: 'hint'})) {
      fixture.componentRef.setInput(name, value);
    }
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(input.id).toBe('email');
    expect(input.type).toBe('email');
    expect(input.readOnly).toBe(true);
    expect(input.disabled).toBe(true);
    expect(input.getAttribute('autocomplete')).toBe('email');
    expect(input.getAttribute('aria-describedby')).toBe('hint');
    expect(fixture.nativeElement.querySelector('label').htmlFor).toBe('email');
  });

  it('updates and removes autocapitalize on the native input', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(input.hasAttribute('autocapitalize')).toBe(false);
    for (const value of ['off', 'sentences']) {
      fixture.componentRef.setInput('autocapitalize', value);
      fixture.detectChanges();
      expect(input.getAttribute('autocapitalize')).toBe(value);
    }
    fixture.componentRef.setInput('autocapitalize', undefined);
    fixture.detectChanges();
    expect(input.hasAttribute('autocapitalize')).toBe(false);
  });

  const query = <E extends Element = HTMLElement>(selector: string) => fixture.nativeElement.querySelector(selector) as E;
  const setInputs = (inputs: Record<string, unknown>) => {
    for (const [name, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(name, value);
    }
    fixture.detectChanges();
  };

  it('keeps the floating label and adds no icon, placeholder or name by default', () => {
    expect(query('label').textContent?.trim()).toBe('Input some text...');
    expect(query('i')).toBeNull();
    expect(query('input').hasAttribute('placeholder')).toBe(false);
    expect(query('input').hasAttribute('aria-label')).toBe(false);
    expect(query('.basic-input').className).toBe('basic-input');
    setInputs({label: 'Email', ariaLabel: 'Work email'});
    expect(query('label').textContent?.trim()).toBe('Email');
    expect(query('input').getAttribute('aria-label')).toBe('Work email');
  });

  it('draws a decorative icon on the left by default and on the right on demand', () => {
    setInputs({icon: 'pi pi-search'});
    const icon = query('.basic-input__icon');
    expect(icon.classList).toContain('pi');
    expect(icon.classList).toContain('pi-search');
    expect(icon.getAttribute('aria-hidden')).toBe('true');
    expect(query('.basic-input').classList).toContain('basic-input_icon-left');
    expect(query('.basic-input').classList).not.toContain('basic-input_icon-right');
    setInputs({iconPos: 'right'});
    expect(query('.basic-input').classList).toContain('basic-input_icon-right');
    expect(query('.basic-input').classList).not.toContain('basic-input_icon-left');
    expect(query('label')).not.toBeNull();
  });

  it('treats an empty icon string as no icon', () => {
    for (const iconPos of ['left', 'right']) {
      setInputs({icon: '', iconPos});
      expect(query('i')).toBeNull();
      expect(query('.basic-input').className).toBe('basic-input');
    }
  });

  it('shows an ordinary placeholder instead of the floating label', () => {
    setInputs({floatLabel: false, placeholder: 'Find a book'});
    expect(query('label')).toBeNull();
    expect(query('input').getAttribute('placeholder')).toBe('Find a book');
    expect(query('.basic-input').classList).toContain('basic-input_plain');
    setInputs({placeholder: ''});
    expect(query('input').hasAttribute('placeholder')).toBe(false);
    setInputs({floatLabel: true});
    expect(query('label')).not.toBeNull();
    expect(query('.basic-input').classList).not.toContain('basic-input_plain');
  });

  it('names a plain field by ariaLabel, then label, then placeholder', () => {
    setInputs({floatLabel: false, placeholder: 'Placeholder'});
    const name = () => query('input').getAttribute('aria-label');
    expect(name()).toBe('Placeholder');
    setInputs({label: 'Label'});
    expect(name()).toBe('Label');
    setInputs({ariaLabel: 'Aria label'});
    expect(name()).toBe('Aria label');
    setInputs({placeholder: '', label: undefined});
    expect(name()).toBe('Aria label');
    setInputs({ariaLabel: undefined});
    expect(query('input').hasAttribute('aria-label')).toBe(false);
    setInputs({ariaLabelledBy: 'heading'});
    expect(query('input').getAttribute('aria-labelledby')).toBe('heading');
  });

  it('keeps the form-field label, id and error on a plain field', () => {
    const host = TestBed.createComponent(PlainFieldHost);
    host.detectChanges();
    const element: HTMLElement = host.nativeElement;
    const input = element.querySelector('input') as HTMLInputElement;
    const label = element.querySelector('label') as HTMLLabelElement;
    expect(element.querySelectorAll('label')).toHaveLength(1);
    expect(label.htmlFor).toBe(input.id);
    expect(input.getAttribute('aria-labelledby')).toBe(label.id);
    expect(input.getAttribute('aria-describedby')).toBe(element.querySelector('.form-field__error')?.id);
    expect(input.getAttribute('aria-invalid')).toBe('true');
  });

  it('keeps the value flowing both ways with an icon and without the floating label', () => {
    setInputs({floatLabel: false, icon: 'pi pi-search', value: 'from code'});
    const input = query<HTMLInputElement>('input');
    expect(input.value).toBe('from code');
    input.value = 'typed';
    input.dispatchEvent(new Event('input'));
    expect(fixture.componentInstance.value()).toBe('typed');
  });

  it('ignores labelType', () => {
    const before = query('.basic-input').innerHTML;
    setInputs({labelType: 'on_label'});
    expect(query('.basic-input').innerHTML).toBe(before);
  });
});
