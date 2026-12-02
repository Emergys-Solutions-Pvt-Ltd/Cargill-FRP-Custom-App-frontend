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

/**
 * One invoice's Details tab fields: POST /{moduleCode}/get-invoice-details { id } (`id` is the record id, e.g.
 * "a0ROS0000000000001"). Rejects with HTTP 404 when the invoice doesn't exist, 422 when the id is malformed.
 */
export const fetchInvoiceDetails = async (moduleCode, id) => {
  const response = await apiClient.post(`/${moduleCode}/get-invoice-details`, { id });
  return response.data.data;
};

/**
 * One page of an invoice's CCPP lines: POST /{moduleCode}/get-ccpp { id, page, pageSize } →
 * { ccpp: [...], pagination: { total, page, pageSize, totalPages, hasNextPage, hasPrevPage } }.
 */
export const fetchInvoiceCcpp = async (moduleCode, id, { page, pageSize }) => {
  const response = await apiClient.post(`/${moduleCode}/get-ccpp`, { id, page, pageSize });
  return response.data.data;
};

/**
 * Files attached to one invoice, newest first: POST /{moduleCode}/get-attachments { id } →
 * [{ attachmentId, fileName, contentType, sizeBytes, description, createdDate, uploadedBy, downloadCount }].
 */
export const fetchInvoiceAttachments = async (moduleCode, id) => {
  const response = await apiClient.post(`/${moduleCode}/get-attachments`, { id });
  return response.data.data.attachments;
};

/**
 * The email an invoice arrived with: POST /{moduleCode}/get-email { id } →
 * { id, invoiceId, from, to: [...] | null, cc: [...] | null, subject, body, receivedAt }. `to` / `cc` are LATAM only.
 */
export const fetchInvoiceEmail = async (moduleCode, id) => {
  const response = await apiClient.post(`/${moduleCode}/get-email`, { id });
  return response.data.data;
};

/** Values for one filter dropdown (e.g. filterKey "status"): POST /{moduleCode}/get-filter-options → ["Settled", …]. */
export const fetchFilterOptions = async (moduleCode, filterKey) => {
  const response = await apiClient.post(`/${moduleCode}/get-filter-options`, { filterKey });
  return response.data.data.options;
};
