import { useContext } from 'react';
import { cn } from '@/lib/utils';
import { LanguageContext } from '@/context/LanguageContext';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { KeyboardArrowDownIcon, KeyboardArrowUpIcon, UnfoldMoreIcon } from '@/components/icons';
// TODO: swap for the shared Button component once it is available
import { Button } from '@/components/ui/button';
import { useSortedRows } from '@/hooks/useSortedRows';
import Typography from './Typography';
import Pagination from './Pagination';

const isEmptyValue = (value) => value === null || value === undefined || value === '';

// Placeholder rows shown while the data loads
const SKELETON_ROW_COUNT = 6;

const getSortIcon = (isSorted, direction) => {
  if (!isSorted) return UnfoldMoreIcon;
  return direction === 'asc' ? KeyboardArrowUpIcon : KeyboardArrowDownIcon;
};

/**
 * Card-style table with sortable headers and the Pagination footer.
 *   columns     [{ key, header, sortable = true, render: (row) => node, className }]
 *               `className` applies to the column's header and body cells (e.g. "text-right")
 *               `header` is already-translated text; `render` is optional (default: row[key], or "-")
 *   rows        the current page of data
 *   rowKey      field that identifies a row (default "id")
 *   loading     true while the rows load: shows shimmering placeholder rows and disables the pagination
 *   pagination  Pagination props (page, limit, totalItems, totalPages, onPageChange, onLimitChange, sizes);
 *               leave it out to hide the footer
 *   headerClassName  extra classes for every header cell (e.g. "normal-case bg-muted" for a plain grey header)
 *   sort, onSortChange  server-side sorting: pass the current { column, direction } and a handler called with
 *               the clicked column key; the page reloads the rows sorted. Without them, clicking a header
 *               sorts the current page in the browser.
 */
const DataTable = ({
  columns,
  rows,
  rowKey = 'id',
  loading = false,
  emptyMessage,
  pagination,
  headerClassName,
  sort: serverSort,
  onSortChange,
}) => {
  const { t } = useContext(LanguageContext);
  const localSorting = useSortedRows(rows);
  const isServerSorted = Boolean(onSortChange);
  const sort = isServerSorted ? { ...serverSort, toggle: onSortChange } : localSorting.sort;
  const sortedRows = isServerSorted ? rows : localSorting.sorted;

  const isEmpty = !loading && sortedRows.length === 0;

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <div className="@container flex min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-card [&_[data-slot=table-container]]:max-h-[60vh] [&_[data-slot=table-container]]:min-h-0 [&_[data-slot=table-container]]:overflow-y-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {columns.map((column) => {
                const isSortable = column.sortable !== false;
                const isSorted = sort.column === column.key;
                const SortIcon = getSortIcon(isSorted, sort.direction);
                return (
                  <TableHead
                    key={column.key}
                    className={cn('sticky top-0 z-10 h-11 bg-card px-3 uppercase', headerClassName, column.className)}
                    aria-sort={isSorted ? (sort.direction === 'asc' ? 'ascending' : 'descending') : undefined}
                  >
                    {isSortable ? (
                      <Button
                        variant="ghost"
                        className="h-auto gap-1 p-0 uppercase hover:bg-transparent"
                        onClick={() => sort.toggle(column.key)}
                      >
                        <Typography as="span" variant="tableHeading">
                          {column.header}
                        </Typography>
                        <SortIcon className="size-3.5" />
                      </Button>
                    ) : (
                      <Typography as="span" variant="tableHeading">
                        {column.header}
                      </Typography>
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>

          <TableBody aria-busy={loading}>
            {loading &&
              Array.from({ length: SKELETON_ROW_COUNT }, (_, rowIndex) => (
                <TableRow key={rowIndex} className="hover:bg-transparent">
                  {columns.map((column) => (
                    <TableCell key={column.key} className={cn('h-11 px-3', column.className)}>
                      {/* animate-shimmer (index.css) overrides the primitive's pulse */}
                      <Skeleton className="h-4 w-full rounded-[4px] animate-shimmer bg-shimmer" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            {isEmpty && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={columns.length} className="p-0">
                  {/* Pinned to the visible width (the card's), so it stays centred in view on wide tables (e.g. 30 CCPP columns) */}
                  <Typography as="div" variant="body" className="sticky left-0 w-[100cqw] py-10 text-center text-muted-foreground">
                    {emptyMessage || t('noDataFound')}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              sortedRows.map((row) => (
                <TableRow key={row[rowKey]} className="hover:bg-row-hover">
                  {columns.map((column) => (
                    <TableCell key={column.key} className={cn('h-11 px-3', column.className)}>
                      {column.render ? column.render(row) : isEmptyValue(row[column.key]) ? '-' : row[column.key]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>

      {pagination && <Pagination {...pagination} loading={loading} />}
    </div>
  );
};

export default DataTable;
