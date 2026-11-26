import { Separator } from '@/components/ui/separator';

/**
 * Thin divider line in the Border / Subtle color. Horizontal by default;
 * use orientation="vertical" (with a height class, e.g. "h-5") between inline items.
 */
const Divider = ({ orientation = 'horizontal', className }) => (
  <Separator orientation={orientation} className={className} />
);

export default Divider;
