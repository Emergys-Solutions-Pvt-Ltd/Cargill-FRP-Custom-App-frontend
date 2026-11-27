import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { SearchIcon } from '@/components/icons';

/**
 * Search box with a leading icon; the parent controls `value`, `onChange`, `placeholder`.
 * `icon` is an icon component from '@/components/icons' (default: SearchIcon).
 */
const SearchInput = ({ value, onChange, placeholder, icon: Icon = SearchIcon, className, ...props }) => (
  <div className={cn('relative w-[287px]', className)}>
    <Icon className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-muted-foreground" />
    <Input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="h-[34px] rounded-[4px] border bg-card py-0.5 pr-1 pl-12 text-sm font-normal leading-normal placeholder:text-disabled focus-visible:ring-2 focus-visible:ring-ring/25"
      {...props}
    />
  </div>
);

export default SearchInput;
