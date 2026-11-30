import { Badge as ShadcnBadge } from '@/components/ui/badge';
import Typography from '@/components/common/Typography';
import { cn } from '@/lib/utils';

const variantStyles = {
  cancelled: 'bg-pending text-badge-cancelled-foreground',
};

const Badge = ({
  variant = 'cancelled',
  textVariant = 'labelStatus',
  className,
  children,
  ...props
}) => (
  <ShadcnBadge
    className={cn(
      'h-auto px-[7.55px] py-0.5',
      variantStyles[variant],
      className,
    )}
    {...props}
  >
    <Typography variant={textVariant}>{children}</Typography>
  </ShadcnBadge>
);

export default Badge;
