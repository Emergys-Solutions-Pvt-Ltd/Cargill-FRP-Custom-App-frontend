import { apiClient } from './network.service';

/** One page of a module's invoices: { data, totalItems, totalPages }. */
export const fetchInvoices = async (appId, { search, page, limit }) => {
  const response = await apiClient.get(`/apps/${appId}/invoices`, { params: { search, page, limit } });
  return response.data;
};
