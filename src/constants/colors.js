// Single source of truth for app colors (from the Figma design system).
// Keys are CSS variable names; main.jsx writes them onto :root, and Tailwind / shadcn tokens
// (bg-primary, text-muted-foreground, border-border, ...) read them.
import { hexToRgbChannels } from '../utils/colorUtils';

const palette = {
  brandPrimary: '#00843D',
  brandDarkGreen: '#003919',
  surfaceCanvas: '#FFFBF7',
  surfaceDefault: '#FFFFFF',
  surfaceSubtle: '#F9FAFB',
  surfaceIcon: '#ECFFF5',
  surfaceHover: '#F3F1EC',
  surfaceSelected: '#E8F4EC',
  surfaceMint: '#ECFFF5',
  textBody: '#1F2A37',
  textHeading: '#111928',
  ticketDescription: '#374151',
  textMetadata: '#111827',
  textSecondary: '#6B7280',
  textDisabled: '#9CA3AF',
  borderDefault: '#D1D5DB',
  borderSubtle: '#E5E7EB',
  linkDefault: '#1C64F2',
  statusPendingSurface: '#FEECDC',
  statusPendingText: '#C97601',
  statusIncludedSurface: '#EDE9FE',
  statusApprovedSurface: '#E1EFFE',
  statusDestructive: '#E02424',
  statusCancelledText: '#8A2C0D',
  red50: '#FDF2F2', // Figma Red/50
  overlayBackdrop: '#000000', // not in Figma: shadcn's built-in overlay color
};

export const colors = {
  // shadcn tokens
  background: palette.surfaceCanvas,
  foreground: palette.textBody,
  card: palette.surfaceDefault,
  'card-foreground': palette.textBody,
  'icon-surface': palette.surfaceIcon,
  popover: palette.surfaceDefault,
  'popover-foreground': palette.textBody,
  primary: palette.brandPrimary,
  'primary-foreground': palette.surfaceDefault,
  secondary: palette.surfaceHover,
  'secondary-foreground': palette.textBody,
  muted: palette.surfaceSubtle,
  'muted-foreground': palette.textSecondary,
  accent: palette.surfaceSelected,
  'accent-foreground': palette.textBody,
  destructive: palette.statusDestructive,
  border: palette.borderSubtle,
  input: palette.borderDefault,
  ring: palette.brandPrimary,
  sidebar: palette.surfaceDefault,
  'sidebar-foreground': palette.textBody,
  'sidebar-primary': palette.brandPrimary,
  'sidebar-primary-foreground': palette.surfaceDefault,
  'sidebar-accent': palette.surfaceHover,
  'sidebar-accent-foreground': palette.textBody,
  'sidebar-border': palette.borderSubtle,
  'sidebar-ring': palette.brandPrimary,

  // App-specific tokens
  'brand-dark': palette.brandDarkGreen,
  heading: palette.textHeading,
  'ticket-description': palette.ticketDescription,
  metadata: palette.textMetadata,
  disabled: palette.textDisabled,
  link: palette.linkDefault,
  success: palette.brandPrimary,
  pending: palette.statusPendingSurface,
  'pending-foreground': palette.statusPendingText,
  'badge-cancelled-foreground': palette.statusCancelledText,
  included: palette.statusIncludedSurface,
  approved: palette.statusApprovedSurface,
  'remove-user-background': palette.red50,
  'accordion-icon': palette.surfaceMint,
  overlay: palette.overlayBackdrop,

  // Legacy stylesheet uses rgba(var(--primary-rgb), alpha) for tinted primary backgrounds
  'primary-rgb': hexToRgbChannels(palette.brandPrimary),
};
