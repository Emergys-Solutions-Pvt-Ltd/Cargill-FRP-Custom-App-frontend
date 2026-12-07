import { cn } from '@/lib/utils';

// Text styles from the Figma design system (Inter, 0 tracking). Add new styles here, not in pages.
const variantStyles = {
  pageHeading: 'text-xl font-semibold leading-[normal] text-heading',
  recordHeading: 'text-xl font-bold leading-9 text-heading',
  sectionHeading: 'text-lg font-semibold leading-normal text-heading',
  body: 'text-sm leading-normal',
  bodyCompact: 'text-sm leading-5',
  labelControl: 'text-sm font-medium leading-normal',
  labelNavigation: 'text-sm font-medium leading-[normal]',
  supporting: 'text-[13px] leading-[normal]',
  tableHeading: 'text-xs font-semibold leading-normal',
  labelField: 'text-xs font-medium leading-[18px]',
  bodySmall: 'text-xs leading-normal',
  labelTabActive: 'text-xs font-medium leading-normal',
  labelStatus: 'text-[11px] font-medium leading-normal',
  userName: 'text-sm font-semibold leading-[14px]',
  userRole: 'text-[11px] leading-3',
  avatarInitials: 'text-xs font-semibold leading-none',
  // Error page (404). errorTitle size is from Figma; TODO: errorCode is estimated from the screenshot
  errorTitle: 'text-[30px] font-normal uppercase leading-normal tracking-[0.15em]',
  errorCode: 'text-[120px] font-bold leading-none tracking-[-0.12em]',
  caption: 'text-[10px] leading-tight',
  toastMessage: 'text-sm font-semibold leading-[22px] align-middle',
  // Login page
  displayHeading: 'text-[53px] font-normal leading-none',
  loginTitle: 'text-[26px] font-bold leading-[1.61] text-heading',
  loginMessage: 'text-base leading-[1.61]',
};

const defaultTags = {
  pageHeading: 'h1',
  recordHeading: 'h1',
  sectionHeading: 'h2',
  body: 'p',
  bodyCompact: 'p',
  supporting: 'p',
  bodySmall: 'p',
  displayHeading: 'h1',
  loginTitle: 'h2',
  loginMessage: 'p',
};

/** Renders text in one of the design-system styles; `as` overrides the HTML tag. */
const Typography = ({ variant = 'body', as, className, ...props }) => {
  const Tag = as || defaultTags[variant] || 'span';
  return <Tag className={cn(variantStyles[variant], className)} {...props} />;
};

export default Typography;
