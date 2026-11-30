/** No column sorted. `sort` objects are { column, direction: 'asc' | 'desc' }. */
export const NO_SORT = { column: '', direction: 'asc' };

/** Clicking a column header: a new column sorts ascending, the same column again reverses the direction. */
export const toggleSort = (sort, columnKey) =>
  sort.column === columnKey
    ? { column: columnKey, direction: sort.direction === 'asc' ? 'desc' : 'asc' }
    : { column: columnKey, direction: 'asc' };
