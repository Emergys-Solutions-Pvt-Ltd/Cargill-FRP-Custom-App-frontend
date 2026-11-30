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

/** Small rounded pill: `label` is the (translated) text, `color` one of the keys above (default neutral). */
const StatusBadge = ({ label, color = 'neutral', className }) => (
  <Badge className={cn('rounded-full border-0', colorStyles[color] ?? colorStyles.neutral, className)}>
    <Typography variant="labelStatus">{label}</Typography>
  </Badge>
);

export default StatusBadge;
