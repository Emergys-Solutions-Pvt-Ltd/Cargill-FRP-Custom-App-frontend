import { cn } from '@/lib/utils';
import Typography from './Typography';

/** Page title and subtitle on the left; `children` (e.g. search box, buttons) on the right. */
const PageHeader = ({ title, subtitle, children, className }) => (
  <div className={cn('flex flex-wrap items-start justify-between gap-4', className)}>
    <div className="flex flex-col gap-1">
      <Typography variant="pageHeading">{title}</Typography>
      {subtitle && (
        <Typography variant="supporting" className="text-muted-foreground">
          {subtitle}
        </Typography>
      )}
    </div>
    {children && <div className="flex items-center gap-3">{children}</div>}
  </div>
);

export default PageHeader;
