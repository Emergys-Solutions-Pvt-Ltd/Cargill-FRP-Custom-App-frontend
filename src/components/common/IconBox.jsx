import { cn } from '@/lib/utils';

/** Small mint square holding an icon, shown before card / accordion titles. */
const IconBox = ({ icon, className }) => (
  <span
    className={cn(
      'flex size-[30px] shrink-0 items-center justify-center rounded-[4px] border-[0.8px] border-border bg-accordion-icon px-2.5 text-brand-dark [&>svg]:size-[17px] [&>svg]:shrink-0',
      className
    )}
  >
    {icon}
  </span>
);

export default IconBox;
