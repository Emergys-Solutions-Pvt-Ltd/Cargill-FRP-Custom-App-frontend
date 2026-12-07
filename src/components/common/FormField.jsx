import { WarningIcon } from '@/components/icons';
import Typography from './Typography';

/**
 * Form field: label (with a red * when `isRequired`) above its input. `htmlFor` links the label to the input id.
 * `error` (optional) shows a warning message under the input.
 */
const FormField = ({ label, htmlFor, isRequired = false, error, children }) => (
  <div className="flex flex-col gap-2">
    <Typography as="label" variant="labelControl" htmlFor={htmlFor} className="text-heading">
      {label}
      {isRequired && <span className="ml-1 text-destructive">*</span>}
    </Typography>
    {children}
    {error && (
      <Typography variant="bodySmall" role="alert" className="flex items-center gap-1 text-destructive">
        <WarningIcon className="size-3.5 shrink-0" />
        {error}
      </Typography>
    )}
  </div>
);

export default FormField;
