import { Button as ShadcnButton } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Typography from './Typography';

// Classes per `variant` and `color`.
const buttonStyles = {
  filled: {
    success: 'bg-primary text-primary-foreground hover:bg-primary/90',
    delete: 'bg-destructive text-primary-foreground hover:bg-destructive/90',
    disabled: 'bg-disabled text-primary-foreground hover:bg-disabled/90',
  },
  outline: {
    success: 'border-primary bg-card text-primary hover:bg-accent',
    delete: 'border-destructive bg-card text-destructive hover:bg-destructive/10',
    cancel: 'border-input bg-card text-heading hover:bg-muted',
  },
};

/**
 * App button built on the shadcn Button. `variant`: filled | outline.
 * `color`: success | delete | cancel (outline only) | disabled (filled only). `icon` shows left of `text`.
 */
const Button = ({ text, icon, variant = 'filled', color = 'success', onClick, className, ...props }) => (
  <ShadcnButton
    onClick={onClick}
    className={cn('h-[37px] gap-2 rounded-[4px] px-3 py-0.5', buttonStyles[variant][color], className)}
    {...props}
  >
    {icon}
    <Typography variant="labelControl">{text}</Typography>
  </ShadcnButton>
);

export default Button;
