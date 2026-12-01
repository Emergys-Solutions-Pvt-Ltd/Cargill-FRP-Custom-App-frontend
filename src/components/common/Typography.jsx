import { cn } from '@/lib/utils';

// Text styles from the Figma design system (Inter, 0 tracking). Add new styles here, not in pages.
const variantStyles = {
  pageHeading: 'text-xl font-semibold leading-[normal] text-heading',
  recordHeading: 'text-xl font-bold leading-9 text-heading',
  sectionHeading: 'text-lg font-semibold leading-normal text-heading',
  body: 'text-sm leading-normal',
  bodyCompact: 'text-sm leading-5',
  ticketDescription: 'text-[15px] leading-[22px] text-ticket-description',
  labelControl: 'text-sm font-medium leading-normal',
  labelNavigation: 'text-sm font-medium leading-[normal]',
  supporting: 'text-[13px] leading-[normal]',
  tableHeading: 'text-xs font-semibold leading-normal',
  labelField: 'text-xs font-medium leading-[18px]',
  bodySmall: 'text-xs leading-normal',
  tabLabel: 'text-xs leading-[normal]',
  tabLabelActive: 'text-xs font-medium leading-[normal]',
  labelStatus: 'text-[11px] font-medium leading-normal',
  userName: 'text-sm font-semibold leading-[14px]',
  userRole: 'text-[11px] leading-3',
  avatarInitials: 'text-xs font-semibold leading-none',
  caption: 'text-[10px] leading-tight',
};

const defaultTags = {
  pageHeading: 'h1',
  recordHeading: 'h1',
  sectionHeading: 'h2',
  body: 'p',
  bodyCompact: 'p',
  ticketDescription: 'p',
  supporting: 'p',
  bodySmall: 'p',
};

/** Renders text in one of the design-system styles; `as` overrides the HTML tag. */
const Typography = ({ variant = 'body', as, className, ...props }) => {
  const Tag = as || defaultTags[variant] || 'span';
  return <Tag className={cn(variantStyles[variant], className)} {...props} />;
};

export default Typography;
