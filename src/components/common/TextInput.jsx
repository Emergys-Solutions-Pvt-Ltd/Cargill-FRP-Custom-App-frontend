import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

/** Text field; the parent controls `value`, `onChange` and `placeholder`. */
const TextInput = ({ value, onChange, placeholder, className, ...props }) => (
  <Input
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className={cn(
      'h-9 w-[286px] rounded-lg border border-input bg-muted p-3 text-sm font-normal leading-tight md:text-sm placeholder:text-disabled focus-visible:ring-2 focus-visible:ring-ring/25',
      className,
    )}
    {...props}
  />
);

export default TextInput;
