import { cn } from '@/lib/utils';
import Typography from './Typography';
import IconBox from './IconBox';

/** White bordered card: header with `icon` + `title` on the left and `actions` on the right, then `children`. */
const SectionCard = ({ icon, title, actions, children, className }) => (
  <section className={cn('flex flex-col gap-4 rounded-[12px] border border-border bg-card p-4', className)}>
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        {icon && <IconBox icon={icon} />}
        <Typography variant="sectionHeading">{title}</Typography>
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
    {children}
  </section>
);

export default SectionCard;
