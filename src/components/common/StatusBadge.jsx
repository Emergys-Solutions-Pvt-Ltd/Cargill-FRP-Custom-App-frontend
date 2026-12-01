import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Typography from './Typography';

// Pill colors. warning / info / success / danger / neutral match the `color` the backend sends
// with each status in /api/lookups; primary is the solid green used by CountBadge.
const colorStyles = {
  primary: 'bg-primary text-primary-foreground',
  warning: 'bg-pending text-pending-foreground',
  info: 'bg-approved text-link',
  included: 'bg-included text-included-foreground',
  success: 'bg-accent text-primary',
  danger: 'bg-remove-user-background text-destructive',
  neutral: 'bg-muted text-muted-foreground',
};

// Pill sizes: small (default) for table rows and counts; large for record headers (Figma: 25px tall, 12px sides)
const sizeStyles = {
  small: { className: '', textVariant: 'labelStatus' },
  large: { className: 'h-[25px] px-3', textVariant: 'labelControl' },
};

/**
 * Rounded pill: `label` is the (translated) text, `color` one of the color keys above (default neutral),
 * `size` small (default) or large.
 */
const StatusBadge = ({ label, color = 'neutral', size = 'small', className }) => (
  <Badge
    className={cn('rounded-full border-0', colorStyles[color] ?? colorStyles.neutral, sizeStyles[size].className, className)}
  >
    <Typography variant={sizeStyles[size].textVariant}>{label}</Typography>
  </Badge>
);

export default StatusBadge;
