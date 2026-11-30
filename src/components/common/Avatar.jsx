import { cn } from '@/lib/utils';
import { getInitials } from '@/utils/userUtils';
import Typography from './Typography';

/** Round avatar with the initials of `name`, colored by role: Admin blue, User purple. Size it with className. */
const Avatar = ({ name = '', isAdmin = false, className }) => (
  <span
    className={cn(
      'flex size-8 shrink-0 items-center justify-center rounded-full',
      isAdmin ? 'bg-avatar-admin text-avatar-admin-foreground' : 'bg-avatar-user text-avatar-user-foreground',
      className
    )}
  >
    <Typography variant="avatarInitials">{getInitials(name)}</Typography>
  </span>
);

export default Avatar;
