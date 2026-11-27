/** True when a filter value means "no filter" (null, undefined, empty string or empty array). */
const isEmptyFilterValue = (value) =>
  value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0);

/** Number of filters that are set (not "All"), e.g. for the FilterPanel badge. */
export const countActiveFilters = (filters) =>
  Object.values(filters).filter((value) => !isEmptyFilterValue(value)).length;

/** True when two filter objects hold the same values. */
export const areFiltersEqual = (first, second) => JSON.stringify(first) === JSON.stringify(second);
