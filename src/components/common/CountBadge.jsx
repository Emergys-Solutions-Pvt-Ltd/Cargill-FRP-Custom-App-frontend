import { Badge } from '@/components/ui/badge';
import Typography from './Typography';

/** Green round bubble showing a number (e.g. active filters); renders nothing when count is 0. */
const CountBadge = ({ count }) => {
  if (!count) return null;

  return (
    <Badge className="min-w-5 rounded-full px-1">
      <Typography variant="labelStatus">{count}</Typography>
    </Badge>
  );
};

export default CountBadge;
