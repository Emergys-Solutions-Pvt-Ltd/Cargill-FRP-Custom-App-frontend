import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { Pagination as PaginationNav, PaginationContent, PaginationItem } from '@/components/ui/pagination';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
// TODO: swap for the shared Button component once it is available
import { Button } from '@/components/ui/button';
import Typography from './Typography';

/** Editable current-page box: type a page number, then Enter or click away to go there. */
const PageInput = ({ page, lastPage, disabled, onPageChange, label }) => {
  const [typedValue, setTypedValue] = useState(String(page));

  const goToTypedPage = () => {
    if (!typedValue) {
      setTypedValue(String(page));
      return;
    }
    const targetPage = Math.min(Math.max(Number(typedValue), 1), lastPage);
    if (targetPage === page) setTypedValue(String(page));
    else onPageChange(targetPage);
  };

  return (
    <Input
      value={typedValue}
      onChange={(e) => setTypedValue(e.target.value.replace(/\D/g, ''))}
      onBlur={goToTypedPage}
      onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
      disabled={disabled}
      inputMode="numeric"
      aria-label={label}
      className="h-9 w-10 border-primary bg-card px-0 text-center"
    />
  );
};

/**
 * "1 - 10 of 50 items  [10/page]  ......  [Previous] [1] of 5 [Next]" footer for server-paged lists.
 * Pages are numbered from 1; `limit` is the number of rows per page.
 */
const Pagination = ({
  page,
  limit,
  totalItems,
  totalPages,
  loading = false,
  onPageChange,
  onLimitChange,
  sizes = [10, 20, 50],
}) => {
  const { t } = useContext(LanguageContext);
  const lastPage = Math.max(totalPages, 1);
  const firstItem = totalItems === 0 ? 0 : (page - 1) * limit + 1;
  const lastItem = Math.min(page * limit, totalItems);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Typography as="span" variant="body">
          {firstItem} - {lastItem} {t('ofItems', { total: totalItems })}
        </Typography>
        <Select value={String(limit)} onValueChange={(size) => onLimitChange(Number(size))} disabled={loading}>
          <SelectTrigger className="h-9 bg-card" aria-label={t('rowsPerPage')}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper">
            {sizes.map((size) => (
              <SelectItem key={size} value={String(size)}>
                {t('perPage', { size })}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <PaginationNav aria-label={t('pagination')} className="mx-0 w-auto">
        <PaginationContent className="gap-2">
          <PaginationItem>
            <Button
              variant="outline"
              className="h-9 bg-card px-4"
              onClick={() => onPageChange(page - 1)}
              disabled={loading || page <= 1}
            >
              {t('previous')}
            </Button>
          </PaginationItem>
          <PaginationItem>
            {/* key={page} resets the typed value whenever the page changes */}
            <PageInput
              key={page}
              page={page}
              lastPage={lastPage}
              disabled={loading}
              onPageChange={onPageChange}
              label={t('currentPage')}
            />
          </PaginationItem>
          <PaginationItem>
            <Typography as="span" variant="body" className="px-1 text-muted-foreground">
              {t('pageOfTotal', { totalPages: lastPage })}
            </Typography>
          </PaginationItem>
          <PaginationItem>
            <Button
              variant="outline"
              className="h-9 bg-card px-4"
              onClick={() => onPageChange(page + 1)}
              disabled={loading || page >= lastPage}
            >
              {t('next')}
            </Button>
          </PaginationItem>
        </PaginationContent>
      </PaginationNav>
    </div>
  );
};

export default Pagination;
