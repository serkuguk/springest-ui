# springest

Standalone UI components for Angular 22.2, OptimusUI 2 and Signal Forms.

## Install

```sh
pnpm add springest@0.5.0 @openng/optimus-ui@2.0.2 @openng/optimus-ui-themes@2.0.2 @openng/icons@1.0.0 @ngx-translate/core@^18.0.0 chart.js@^4.5.0
```

Angular common/core/forms/platform-browser/router (^22.2.2), CDK (^22.2.3) and RxJS (^7.8.0) must be provided by the application. This release supports Angular 22 only and uses stable Angular Signal Forms. Configure an OptimusUI theme in your application.

OptimusUI 2 also requires Angular CDK, Router and platform-browser 22. Install these in the application if they are not already present. For library development use TypeScript 6.0.x and Node.js `^22.22.3`, `^24.15.0` or `>=26.0.0`.

```sh
pnpm add @angular/cdk@^22.2.3 @angular/router@^22.2.2 @angular/platform-browser@^22.2.2
```

Configure providers in `app.config.ts` (Table also uses ngx-translate):

```ts
import {ApplicationConfig} from '@angular/core';
import {provideTranslateService} from '@ngx-translate/core';
import {provideOptimus} from '@openng/optimus-ui/config';
import Aura from '@openng/optimus-ui-themes/aura';

export const appConfig: ApplicationConfig = {
  providers: [
    provideOptimus({theme: {preset: Aura}}),
    provideTranslateService(),
  ],
};
```

Add the icon font to the application's global `styles.css`:

```css
@import '@openng/icons/openng-icons.css';
```

Theme and icons are application dependencies; springest does not configure them.

## Import by parts

Every component also has its own entry point, so an application can load only what a route needs:

```ts
import {ButtonComponent} from 'springest/button';
import {BasicInputComponent} from 'springest/basic-input';
import {FormFieldComponent} from 'springest/form-field';
```

| Entry point | Exports |
| --- | --- |
| `springest/avatar` | AvatarComponent |
| `springest/basic-input` | BasicInputComponent |
| `springest/basic-select` | BasicSelectComponent |
| `springest/button` | ButtonComponent and its types |
| `springest/calendar` | CalendarComponent |
| `springest/charts` | ChartsComponent and the chart option types |
| `springest/checkbox` | CheckboxComponent |
| `springest/dialog` | DialogComponent |
| `springest/file-picker` | FilePickerComponent |
| `springest/form-field` | FormFieldComponent, FieldErrorMessages |
| `springest/input-number` | InputNumberComponent |
| `springest/multi-select` | MultiSelectComponent |
| `springest/pagination` | PaginationComponent |
| `springest/password-input` | PasswordInputComponent |
| `springest/segmented-control` | SegmentedControlComponent and its context type |
| `springest/stepper` | StepperControlComponent, StepperStepDirective and their types |
| `springest/table` | TableComponent and its types |
| `springest/textarea` | TextareaComponent |
| `springest/toast` | ToastComponent, ToastService and their types |
| `springest/toggle` | ToggleComponent |
| `springest/types` | ControlItemInterface, Value, ChartData and the other shared types |

`springest` still exports everything above. A class imported from a part and from `springest` is the same class, so both forms can be mixed. The OptimusUI re-exports and the types `AccordionValue`, `TooltipPosition`, `TooltipEvent` and `ConfirmPopupDefaultFocus` are available only from `springest`.

## Colours

Component styles read the `--springest-*` custom properties below. springest never sets them, so define any of them on `:root`, on a block or on a single component; a variable that is not set keeps the default colour.

```css
:root {
  --springest-accent: #2d5016;
  --springest-accent-hover: #3e6b20;
}
```

| Variables (`--springest-…`) | Used for |
| --- | --- |
| `accent`, `accent-hover`, `accent-soft`, `on-accent` | Button, active stepper step, table link and hovered table row |
| `success` | Completed stepper step (see the note below) |
| `outlined-text`, `outlined-border`, `outlined-border-hover`, `outlined-surface-hover` | Outlined button that is not icon-only. When unset they follow `accent`, `accent-hover` and `accent-soft` |
| `surface`, `surface-muted`, `surface-alt`, `surface-disabled` | Fields, table cells, icon-only buttons and stepper panels; table header, step number and hovered step; even table rows; disabled state |
| `border`, `border-hover`, `border-focus`, `border-disabled`, `focus-ring` | Borders of fields, table, icon-only buttons and stepper divider lines (not the step connectors); focus ring of fields, stepper steps and buttons that are not icon-only |
| `text`, `text-muted`, `text-disabled` | Text of fields and table cells; labels, placeholders, field icons, table header and table paginator, inactive steps and stepper content with its navigation buttons; disabled text |
| `danger`, `warning` | Error text of FormFieldComponent and error border of BasicInputComponent; warning text (see the note below) |
| `shadow`, `shadow-hover` | Shadow colour of buttons that are neither outlined nor icon-only |

“Fields” here means BasicInput, PasswordInput, BasicSelect and Calendar. Other components, such as Textarea, InputNumber and MultiSelect, do not read these variables.

In the stepper, `--p-surface-200` of the OptimusUI theme still colours the panel borders when `--springest-border` is not set.

Limits:

- The colour of a floating label on a focused or filled field comes from the OptimusUI theme; `text-muted` applies to the label at rest.
- On hover and focus the OptimusUI theme styles a text field and a BasicSelectComponent with selectors as specific as the ones of springest, so the stylesheet loaded later wins. If `border-hover`, `border-focus` or `focus-ring` have no effect on them, override the OptimusUI theme tokens or use a more specific selector.
- The colour variables do not reach CheckboxComponent: its stylesheet does not apply to the rendered checkbox, which takes its colours from the OptimusUI theme, as in 0.4.0.
- `surface-disabled`, `border-disabled` and `text-disabled` apply only to a disabled button that is not icon-only, CalendarComponent and BasicSelectComponent; an outlined button takes no `surface-disabled` and BasicSelect takes no `text-disabled`. They have no effect on a disabled text field, which keeps the normal border and takes its background and text colour from the OptimusUI theme or from `surface` and `text`, depending on which stylesheet loads later, or a disabled password field, which keeps the colours of an enabled one, nor on icon-only buttons and stepper steps, as in 0.4.0.
- `success` and `warning` have no visible effect in this release: no element rendered by springest matches the rules that read them.

## Upgrade from springest 0.4.0

Install `springest@0.5.0`. Selectors, inputs, outputs and peer dependencies of 0.4.0 are unchanged, and imports from `springest` keep working.

- `styleClass="p-button-outlined"` on `app-button` now gives an outlined button: transparent background, accent border and text, no shadow. In 0.4.0 it looked like a filled button, so check the places that already pass this class. Icon-only buttons look the same as before.
- Table shows a dash instead of an invalid date in date columns.
- The accessible names of the table editing buttons and of the FilePicker clear button can be translated (`TABLE.EDIT_ROW`, `TABLE.SAVE_ROW`, `TABLE.CANCEL_EDITING`, `FILE_PICKER.CLEAR_FILES`).
- Stepper starts on the first step that is not disabled.

## Upgrade from springest 0.3.0

Remove `primeng` and replace springest with `springest@0.5.0` and the packages above using pnpm. Remove old theme/icon packages once the application no longer imports them. Keep Angular 22.2, Chart.js and ngx-translate on their existing compatible versions. Do not bypass peer-dependency checks.

| Previous application configuration | Replacement |
| --- | --- |
| `providePrimeNG` from `primeng/config` | `provideOptimus` from `@openng/optimus-ui/config` |
| `@primeuix/themes/...` | `@openng/optimus-ui-themes/...` |
| `primeicons/primeicons.css` | `@openng/icons/openng-icons.css` |
| Direct imports `primeng/...` | `@openng/optimus-ui/...` |

springest selectors, inputs/outputs, Signal Forms integration and public type names are retained. Keep `p-*` selectors, `pTemplate`, `.p-*`, `pi-*` classes and `--p-*` variables. Direct exports use OptimusUI's actual runtime API: retaining type names does not make every signature identical to PrimeNG 22. For example, Accordion array models must use homogeneous `string[] | number[]`, as in the example below. The compatibility alias `AccordionValue` still permits mixed arrays for existing type imports; narrow the model passed to OptimusUI's Accordion.

See the [OptimusUI migration guide](https://v1.optimus.openng.org/migration/primeng) for the rename map and the [v2 update guide](https://optimus.openng.org/migration/update) for version requirements. Use v2 for Angular 22; do not run v1 installation commands. MIT notices are retained in the distributed LICENSE; preserve dependency copyright notices when redistributing their code.

```ts
import { ButtonComponent, BasicSelectComponent } from 'springest';
```

BasicSelect supports a scalar or null value. Use object options with `optionLabel` (default: `name`) and `optionValue` to select a property. Bind with Angular Signal Forms `[formField]` or two-way `[(value)]`. `changed` emits the selected value, blur marks the field touched, and `closed` emits when the popup closes.

## Fields and validation

`BasicInputComponent`, `TextareaComponent`, `FilePickerComponent`, `ToggleComponent`, and `SegmentedControlComponent` support `[formField]` or `[(value)]`, `changed`, `touched`, `disabled`, and `readonly`. Validation belongs in your form schema. `FormFieldComponent` also accepts an existing Reactive Forms `AbstractControl`.

```ts
import {Component, signal} from '@angular/core';
import {email, form, FormField, max, maxLength, min, minLength, required, submit} from '@angular/forms/signals';
import {BasicInputComponent, FormFieldComponent, TextareaComponent} from 'springest';

@Component({
  imports: [FormField, FormFieldComponent, BasicInputComponent, TextareaComponent],
  template: `
    <form novalidate (submit)="$event.preventDefault(); save()">
      <app-form-field [field]="fields.email" label="Email" [showLabel]="true" [submitted]="submitted()">
        <app-basic-input type="email" [formField]="fields.email" autocomplete="email" />
      </app-form-field>
      <app-form-field [field]="fields.amount" label="Amount" [showLabel]="true" [submitted]="submitted()">
        <app-basic-input type="number" [formField]="fields.amount" [step]="1" />
      </app-form-field>
      <app-form-field [field]="fields.note" [submitted]="submitted()">
        <app-textarea label="Note" [formField]="fields.note" [rows]="4" />
      </app-form-field>
      <button type="submit">Save</button>
    </form>
  `,
})
export class Editor {
  readonly submitted = signal(false);
  readonly data = signal({email: '', amount: null as number | null, note: ''});
  readonly fields = form(this.data, path => {
    required(path.email, {message: 'Email is required'});
    email(path.email, {message: 'Enter a valid email'});
    min(path.amount, 1, {message: 'Number must be between 1 and 100'});
    max(path.amount, 100, {message: 'Number must be between 1 and 100'});
    minLength(path.note, 8, {message: 'Minimum 8 characters'});
    maxLength(path.note, 500);
  });
  async save() {
    this.submitted.set(true);
    await submit(this.fields, async () => { console.log(this.data()); });
  }
}
```

Input `type` accepts `text` (default), `email`, `search`, or `number`. Text types emit strings; number emits `number | null`, with an empty field represented by `null`. Initialize numeric form/two-way values with `null` or a number. For two-way `[(value)]`, `min`, `max`, and `step` are native input attributes. With `[formField]`, configure `min`, `max`, and `maxLength` in the schema: Angular supplies them to the control and rejects simultaneous property bindings. `step` can still be supplied directly. Input also forwards `autocomplete`, `autocapitalize`, `lang`, `spellcheck`, `readonly`, and both `disabled` and the existing `isDisabled`. The existing `placeholder` remains the fallback floating label when `label` is omitted.

Import `PasswordInputComponent` for password fields. Its `autocomplete` reaches the native password input; choose `current-password` for sign-in or `new-password` for creating/changing a password. Disable automatic capitalization for identifiers with Input's `autocapitalize="off"`:

```html
<app-password-input autocomplete="current-password" [(value)]="password" />
<app-password-input autocomplete="new-password" [(value)]="newPassword" />
<app-basic-input label="Username" autocomplete="username" autocapitalize="off" [(value)]="username" />
```

### Icon and floating label

`app-basic-input` can draw an icon inside the field. `icon` is a CSS class, such as `pi pi-search`; an empty string means no icon. `iconPos` is `left` (default) or `right`. The icon is decorative: screen readers skip it and a click on it goes to the input.

```html
<app-basic-input label="Email" icon="pi pi-envelope" [(value)]="email" />
<app-basic-input label="Code" icon="pi pi-info-circle" iconPos="right" [(value)]="code" />
```

Set `floatLabel` to false to drop the floating label; it is true by default. `placeholder` then becomes an ordinary placeholder, and an empty string removes it; without a `placeholder` the default text “Input some text...” is shown. The accessible name of the input is `ariaLabel`, otherwise `label`, otherwise `placeholder`; `ariaLabelledBy` and the label of `app-form-field` work as before and take precedence. `labelType` has no effect.

```html
<app-basic-input [floatLabel]="false" placeholder="" ariaLabel="Search" icon="pi pi-search" [(value)]="query" />
```

FormField displays the first error after touch or when `submitted` is true. Angular `submit()` also marks invalid fields touched. Reset your `submitted` signal when starting a fresh form. Messages prefer `errorMessages` overrides, then the validator's `message`, then English defaults. The existing `ERRORS.FIELD_REQUIRED` translation is used when available. Override entries can be text or a function receiving the error parameters:

```html
<app-form-field [field]="fields.note"
  [errorMessages]="{required: 'Обязательное поле', minLength: 'Минимум 8 символов'}">
  <app-textarea [formField]="fields.note" label="Описание" />
</app-form-field>
```

Use one control per FormField. The wrapper owns its `controlId`, label and error IDs; outside it, controls use a unique `inputId` which you can override. Controls expose `ariaLabel`, `ariaLabelledBy`, `ariaDescribedBy`, and `ariaInvalid`. Descriptions preserve your supplied IDs and append the visible error ID. Labels and errors reach the internal native/focusable element, including Select, MultiSelect, Password, Checkbox and Calendar (`global-calendar`). Readonly disables selection in Select/MultiSelect and blocks date selection as well as typing in Calendar.

## Files, switches and segmented choices

```html
<app-file-picker label="Attachments" [(value)]="files" accept=".pdf,image/*" [multiple]="true" />
<app-toggle label="Notifications" [(value)]="notifications" />
<app-segmented-control label="Plan" [items]="plans" [(value)]="plan" variant="cards">
  <ng-template #item let-item let-selected="selected">
    <strong>{{ item.label }}</strong>
    <span>{{ selected ? 'Selected' : 'Choose this plan' }}</span>
  </ng-template>
</app-segmented-control>
```

Import `FilePickerComponent`, `ToggleComponent`, and `SegmentedControlComponent` in the consuming standalone component. Initialize `files` as `File[] = []`, notifications as a boolean, and plan as `Value | null`. `plans` uses the existing `ControlItemInterface[]`, for example `[{label: 'Basic', value: 'basic'}, {label: 'Pro', value: 'pro'}]`.

FilePicker selects local files and displays their names. Default selection is a single file; clearing or resetting to `[]` also clears the native picker, allowing the same file to be selected again. Cancelling the picker preserves the current selection. `accept` is a browser hint; validate files before upload in your application.

Set `FILE_PICKER.CLEAR_FILES` in the application's ngx-translate catalog to translate the clear button. The default label is “Clear files”, including in apps without a translation provider.

SegmentedControl selects one scalar value and defaults to `variant="segments"`. `allowEmpty` defaults to false, so clicking the selected item keeps it selected. Cards use the same keyboard behavior and can project `#item` with `$implicit: ControlItemInterface` and `selected: boolean` (`SegmentedControlItemContext`). Readonly disables interaction in Toggle and SegmentedControl.

## Buttons, dialog and pagination

```html
<app-button type="submit" [loading]="saving" [aria]="{'aria-label': 'Save changes'}">
  <span>Save <strong>changes</strong></span>
</app-button>

<app-dialog [(visible)]="confirmVisible" header="Confirm changes"
  [closable]="!saving" [closeOnEscape]="!saving" [dismissableMask]="false" closeAriaLabel="Закрыть">
  <p>Apply these changes?</p>
  <div dialogActions>
    <app-button label="Cancel" (click)="confirmVisible = false" />
    <app-button label="Apply" [loading]="saving" (click)="apply()" />
  </div>
</app-dialog>

<app-pagination [(first)]="offset" [(rows)]="pageSize" [totalRecords]="total"
  [rowsPerPageOptions]="[10, 25, 100]" (pageChange)="loadPage($event)" />
```

For a secondary action add the OptimusUI outlined class:

```html
<app-button label="Details" styleClass="p-button-outlined" />
```

Import `ButtonComponent`, `DialogComponent`, and `PaginationComponent`. Button projects nested content into its actual button and forwards its `aria` dictionary there. Loading shows the OptimusUI spinner, sets `aria-busy`, and disables activation; use an accessible name for icon-only buttons.

Dialog is modal and traps focus, restoring the opener's focus after closing. `closable` and `closeOnEscape` default to true; `dismissableMask` defaults to false. Set `dismissableMask` to true to allow background dismissal. Set `closable` to false during saving to hide the close button and block Escape/background dismissal, including while the dialog is already open. `closeAriaLabel` supplies the close button's accessible name; leaving it unset preserves OptimusUI's existing default. Dragging and resizing are disabled. The application supplies all action buttons through `[dialogActions]` and controls `visible`; disable or guard its own Cancel action during saving too.

Pagination defaults to `first = 0`, `rows = 10`, and `totalRecords = 0`. `first` is the record offset, and `page` in the exported `PaginatorState` event is zero-based. The component changes page state; the application loads or slices records.

## Development checks

From the repository root, run `pnpm install --frozen-lockfile`, `pnpm build` and `pnpm check:ui`. The last command compiles the strict Angular consumer templates and runs every UI spec with the repository's Jest installation. Run `pnpm check:toast` for Toast or select specs with `node scripts/check-toast.cjs "projects/ui/src/lib/button/*.spec.ts"`.

## Toast

Import the standalone host and place it once in your application's root template:

```ts
import { Component, inject } from '@angular/core';
import { ToastComponent, ToastService } from 'springest';

@Component({
  selector: 'app-root',
  imports: [ToastComponent],
  template: '<app-toast /><button (click)="save()">Save</button>',
})
export class AppComponent {
  private readonly toast = inject(ToastService);

  save(): void {
    this.toast.mostrarToast('Saved', 'Your changes were saved', 'correct');
  }
}
```

`mostrarToast(message, description = null, variant = 'correct')` supports `correct`, `warn`, `error`, and `info`. A new notification replaces the current one and restarts its five-second lifetime. The host appears at the top right using your configured OptimusUI theme. Close it with its accessible close button or call `clear()`. `toast$` emits the current `ToastPayload` or `null`.

`ToastService` is provided in root. The host provides its own OptimusUI `MessageService`; no application provider is needed. `ToastPayload` and `ToastVariant` are also exported from `springest`.

## Available components

All imports below come from `springest` or from the part of the component (see Import by parts). Existing selectors remain unchanged.

| Area | Exports |
| --- | --- |
| Text and numbers | BasicInputComponent, InputNumberComponent, PasswordInputComponent, TextareaComponent |
| Choices | BasicSelectComponent (dropdown), MultiSelectComponent, CheckboxComponent, ToggleComponent, SegmentedControlComponent |
| Forms | FormFieldComponent, FilePickerComponent, CalendarComponent, StepperControlComponent, StepperStepDirective |
| Data and display | TableComponent, PaginationComponent, ChartsComponent, AvatarComponent |
| Actions and feedback | ButtonComponent, DialogComponent, ToastComponent, ToastService |
| Official OptimusUI API | ProgressSpinner, Tooltip, Popover, ConfirmPopup, ConfirmationService, Accordion, AccordionPanel, AccordionHeader, AccordionContent |

### InputNumber

Import `InputNumberComponent` and add it to the consuming component's imports. Initialize `amount` as `signal<number | null>(null)`.

```html
<app-input-number label="Amount" [(value)]="amount" [min]="-100" [max]="100"
  [step]="0.5" locale="en-US" [minFractionDigits]="0" [maxFractionDigits]="2" />
<app-input-number label="Price" [(value)]="amount" mode="currency" currency="EUR" locale="de-DE" />
```

The value is a number or null; clearing produces null. Formatting is delegated to OptimusUI.
Currency mode requires a currency code. Defaults: decimal mode, step 1 and OptimusUI's locale/fraction settings.
Use `[formField]="fields.amount"` with a numeric Signal Forms field as in the Fields and validation example.
Put min/max validators in the schema when using formField; do not also bind those inputs.
The component supports FormField labels/errors, changed/touch events, touched, disabled, readonly,
ariaLabel, ariaLabelledBy, ariaDescribedBy, ariaInvalid and focus().
BasicInput with type="number" remains available for native numeric input.

### Spinner, Tooltip, Popover and Accordion

These are direct OptimusUI exports: use their official selectors and inputs.

```ts
import {
  ProgressSpinner, Tooltip, Popover,
  Accordion, AccordionPanel, AccordionHeader, AccordionContent,
} from 'springest';
// Add these exports to the consuming component's imports.
// Component property used by the example:
activePanel: string | number | string[] | number[] | null | undefined = null;
```

```html
<p-progress-spinner ariaLabel="Loading data" />
<button type="button" pTooltip="More information" tooltipEvent="both">Help</button>

<button type="button" (click)="details.toggle($event)">Details</button>
<p-popover #details>
  <p>Additional information</p>
  <button type="button" (click)="details.hide()">Close</button>
</p-popover>

<p-accordion [(value)]="activePanel">
  <p-accordion-panel value="details">
    <p-accordion-header>Details</p-accordion-header>
    <p-accordion-content>Panel content</p-accordion-content>
  </p-accordion-panel>
</p-accordion>
```

Popover exposes show(event), toggle(event) and hide(). Accordion supports multiple expanded
panels with `[multiple]="true"` and an array value. Give each panel a stable, distinct value.
Tooltip supports hover, focus or both; use both for mouse and keyboard access.
Public types include AccordionValue, TooltipPosition, TooltipEvent and the
Tooltip/Popover/ConfirmPopup/ProgressSpinner PassThrough types.

### ConfirmPopup

Provide ConfirmationService in the component that hosts p-confirmpopup and triggers it,
or once at the application root. It is not automatically provided by springest.

```ts
import {Component, inject} from '@angular/core';
import {ConfirmPopup, ConfirmationService} from 'springest';

@Component({
  imports: [ConfirmPopup],
  providers: [ConfirmationService],
  template: `
    <button type="button" (click)="confirm($event)">Apply changes</button>
    <p-confirmpopup />
  `,
})
export class ConfirmExample {
  private readonly confirmation = inject(ConfirmationService);
  confirm(event: MouseEvent): void {
    this.confirmation.confirm({
      target: event.currentTarget as HTMLElement,
      message: 'Apply these changes?',
      acceptLabel: 'Apply',
      rejectLabel: 'Cancel',
      accept: () => this.apply(),
    });
  }
  apply(): void { /* application action */ }
}
```

The Confirmation type is also exported. Dialog is the existing modal app-dialog;
Popover is for arbitrary anchored content; ConfirmPopup is for anchored confirmation.
Toast continues to use ToastComponent and ToastService as documented above.

### Table behavior

Import TableComponent and configure `provideTranslateService()` from `@ngx-translate/core`
at the application root; table headers and tooltip messages use its translation pipe.
Set `TABLE.EDIT_ROW`, `TABLE.SAVE_ROW` and `TABLE.CANCEL_EDITING` in the application catalog for
the accessible names of the editing buttons. Missing keys use the English names.

Columns are visible unless visible is false. Editing uses editableFieldName, or the first
column marked modificable. Only that cell is edited; empty values cannot be saved.
Activate the edit button/cell to focus the editor. Enter saves and Escape cancels.
rowUpdate contains the original row object, field and new string value; the application applies
the update. Sorting and editing never change input rows. Editing preserves the current page
and is cancelled if its row object is removed or replaced.
Empty values and invalid dates sort last in either direction. The `datetime`, `date-mes`
and `date-reverse` columns display a dash for empty or unformattable values.

## License

MIT. See LICENSE.
