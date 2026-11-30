import { useMemo, useState } from 'react';
import { NO_SORT, toggleSort } from '@/utils/sortUtils';

/** Local column sorting of the current (server-paged) page. Click a column to sort it, again to reverse. */
export const useSortedRows = (rows) => {
  const [sort, setSort] = useState(NO_SORT);
  const { column, direction } = sort;

  const toggle = (key) => setSort((current) => toggleSort(current, key));

  const sorted = useMemo(() => {
    if (!column) return rows;
    const sign = direction === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const valA = String(a[column] ?? '').toLowerCase();
      const valB = String(b[column] ?? '').toLowerCase();
      return valA < valB ? -sign : valA > valB ? sign : 0;
    });
  }, [rows, column, direction]);

  return { sorted, sort: { column, direction, toggle } };
};
