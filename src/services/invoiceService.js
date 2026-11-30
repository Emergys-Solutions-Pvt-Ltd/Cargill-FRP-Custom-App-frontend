import { apiClient } from './network.service';

/**
 * One page of a module's invoices: POST /{moduleCode}/get-invoices (moduleCode: rso, fp or lfp).
 * `body`: { page, pageSize, globalSearch, sort: [{ col, dir }], ...filters (e.g. status: [...]) }.
 * Returns { invoices, pagination: { total, page, pageSize, totalPages, hasNextPage, hasPrevPage } }.
 */
export const fetchInvoices = async (moduleCode, body) => {
  const response = await apiClient.post(`/${moduleCode}/get-invoices`, body);
  return response.data.data;
};

/** Values for one filter dropdown (e.g. filterKey "status"): POST /{moduleCode}/get-filter-options → ["Settled", …]. */
export const fetchFilterOptions = async (moduleCode, filterKey) => {
  const response = await apiClient.post(`/${moduleCode}/get-filter-options`, { filterKey });
  return response.data.data.options;
};
