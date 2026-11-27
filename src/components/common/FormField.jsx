import Typography from './Typography';

/** Form field: label (with a red * when `isRequired`) above its input. `htmlFor` links the label to the input id. */
const FormField = ({ label, htmlFor, isRequired = false, children }) => (
  <div className="flex flex-col gap-2">
    <Typography as="label" variant="labelControl" htmlFor={htmlFor} className="text-heading">
      {label}
      {isRequired && <span className="ml-1 text-destructive">*</span>}
    </Typography>
    {children}
  </div>
);

export default FormField;
