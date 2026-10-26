import { useMemo, useState } from 'react';

/** Local column sorting of the current (server-paged) page. Click a column to sort it, again to reverse. */
export const useSortedRows = (rows) => {
  const [column, setColumn] = useState('');
  const [direction, setDirection] = useState('asc');

  const toggle = (key) => {
    if (column === key) {
      setDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setColumn(key);
      setDirection('asc');
    }
  };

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
