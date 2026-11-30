import StatusBadge from './StatusBadge';

/** Green round bubble showing a number (e.g. active filters); renders nothing when count is 0. */
const CountBadge = ({ count }) =>
  count ? <StatusBadge label={count} color="primary" className="min-w-5 px-1" /> : null;

export default CountBadge;
