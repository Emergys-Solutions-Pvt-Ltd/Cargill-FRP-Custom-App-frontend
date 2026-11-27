import { useContext, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { LanguageContext } from '@/context/LanguageContext';
import SearchInput from './SearchInput';
import Typography from './Typography';

const BATCH_SIZE = 20;
const SCROLL_END_OFFSET = 20;
const optionRowClassName =
  'flex h-9 w-full items-center justify-between gap-2.5 px-4 text-left text-foreground outline-none hover:bg-secondary focus-visible:bg-secondary';

/**
 * Dropdown with search (hide it with `isSearchable={false}`). `options` is [{ label, value }].
 * Single select: `value` is one value. Multi select (`isMultiSelectAllowed`): `value` is an array.
 * `onChange` returns the new value. The first row clears the selection (null, or [] for multi select);
 * its text is `noneLabel` (default "All"); hide that row with `isClearable={false}`.
 * Shows 8 rows at a time and renders more options as the list scrolls.
 */
const Select = ({
  value,
  options,
  onChange,
  placeholder,
  noneLabel,
  isClearable = true,
  isSearchable = true,
  isMultiSelectAllowed = false,
  className,
}) => {
  const { t } = useContext(LanguageContext);
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);

  const isSelected = (optionValue) =>
    isMultiSelectAllowed ? value?.includes(optionValue) : value === optionValue;

  // Nothing picked: the first ("All") row gets the check mark
  const hasNoSelection = isMultiSelectAllowed ? !value?.length : value === null || value === undefined || value === '';

  const selectedLabels = options
    .filter((option) => isSelected(option.value))
    .map((option) => option.label)
    .join(', ');

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchText.toLowerCase()),
  );

  const handleOpenChange = (open) => {
    setIsOpen(open);
    setSearchText('');
    setVisibleCount(BATCH_SIZE);
  };

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
    setVisibleCount(BATCH_SIZE);
  };

  const handleListScroll = ({ currentTarget }) => {
    const isNearEnd =
      currentTarget.scrollTop + currentTarget.clientHeight >= currentTarget.scrollHeight - SCROLL_END_OFFSET;
    if (isNearEnd) setVisibleCount((count) => count + BATCH_SIZE);
  };

  const handleNoneClick = () => {
    onChange(isMultiSelectAllowed ? [] : null);
    setIsOpen(false);
  };

  const handleOptionClick = (optionValue) => {
    if (!isMultiSelectAllowed) {
      onChange(optionValue);
      setIsOpen(false);
      return;
    }
    const selectedValues = value ?? [];
    onChange(
      selectedValues.includes(optionValue)
        ? selectedValues.filter((selectedValue) => selectedValue !== optionValue)
        : [...selectedValues, optionValue],
    );
  };

  return (
    <div className={cn('w-[362px]', className)}>
      <Popover open={isOpen} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="flex h-8 w-full items-center justify-between gap-2 rounded-[6px] border border-input bg-muted px-2.5 py-0.5 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
          >
            <Typography variant="body" as="span" className={cn('truncate', !selectedLabels && 'text-disabled')}>
              {selectedLabels || placeholder}
            </Typography>
            <ChevronDown
              className={cn('size-4 shrink-0 text-muted-foreground transition-transform', isOpen && 'rotate-180')}
            />
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-(--radix-popover-trigger-width) p-0">
          {isSearchable && (
            <div className="border-b border-border p-3">
              <SearchInput value={searchText} onChange={handleSearchChange} placeholder={t('search')} className="w-full" />
            </div>
          )}
          <div className="max-h-72 overflow-y-auto py-1" onScroll={handleListScroll}>
            {isClearable && (
              <button type="button" onClick={handleNoneClick} className={optionRowClassName}>
                <Typography variant="body" as="span" className="truncate">
                  {noneLabel ?? t('all')}
                </Typography>
                {hasNoSelection && <Check className="size-4 shrink-0 text-primary" />}
              </button>
            )}
            {filteredOptions.slice(0, visibleCount).map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleOptionClick(option.value)}
                className={optionRowClassName}
              >
                <Typography variant="body" as="span" className="truncate">
                  {option.label}
                </Typography>
                {isSelected(option.value) && <Check className="size-4 shrink-0 text-primary" />}
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default Select;
