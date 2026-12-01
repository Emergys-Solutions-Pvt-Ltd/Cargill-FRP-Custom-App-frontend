import { cn } from '@/lib/utils';
import Typography from './Typography';

/**
 * Read-only label / value grid: 4 columns on desktop, 2 on tablet, 1 on mobile.
 * `items`: [{ key, label, value }]; `label` is translated text, `value` the text to show.
 */
const DetailGrid = ({ items, className }) => (
  <dl className={cn('grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4', className)}>
    {items.map(({ key, label, value }) => (
      <div key={key} className="flex min-w-0 flex-col gap-1.5">
        <Typography variant="labelField" as="dt" className="text-muted-foreground">
          {label}
        </Typography>
        <Typography variant="bodyCompact" as="dd" className="break-words text-metadata">
          {value}
        </Typography>
      </div>
    ))}
  </dl>
);

export default DetailGrid;
