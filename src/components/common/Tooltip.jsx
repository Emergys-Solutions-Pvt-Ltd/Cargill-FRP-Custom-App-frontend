import {
  Tooltip as TooltipRoot,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import Typography from './Typography';

/**
 * Figma tooltip: white card, soft shadow, body text, no arrow. Shows `content` on hover/focus of `children`.
 * `children` must be a single element that can hold a ref (e.g. a link or button).
 */
const Tooltip = ({ content, side = 'right', children }) => (
  <TooltipProvider>
    <TooltipRoot>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        side={side}
        sideOffset={8}
        showArrow={false}
        className="rounded-lg bg-popover px-3 py-2 text-popover-foreground shadow-md"
      >
        <Typography as="span" variant="body">
          {content}
        </Typography>
      </TooltipContent>
    </TooltipRoot>
  </TooltipProvider>
);

export default Tooltip;
