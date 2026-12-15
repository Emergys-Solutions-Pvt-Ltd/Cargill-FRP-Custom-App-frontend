// Mock API for local UI work without a backend. network.service.js uses it as apiClient's adapter when
// VITE_USE_MOCK_API=true: every call is answered here from mockData.js, in the API's { success, message, data } shape.
// Lists page, search, sort and filter like the API. Changes (add / edit / delete user, downloads) last until reload.
import { AxiosError } from 'axios';
import { INVOICE_MODULES } from '@/constants/invoiceConstants';
import { mockApps, mockDownloads, mockUsers } from './mockData';

// Short delay so loading states (table skeleton, "Loading...") show as they do with a real server
const RESPONSE_DELAY_MS = 300;

const users = mockUsers.map((user) => ({ ...user }));
const downloads = [...mockDownloads];

// The signed-in user is the one named in VITE_DEV_USER_EMAIL, as with the real backend's dev sign-in
const signedInEmail = (import.meta.env.VITE_DEV_USER_EMAIL ?? '').trim().toLowerCase();
const findSignedInUser = () => users.find((user) => user.email === signedInEmail);

class MockApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const sortValue = (value) => (Number.isFinite(Number(value)) && value !== '' ? Number(value) : String(value).toLowerCase());

/** Sorts by one column like the API: empty values always last, numbers as numbers. */
const compareBy = (column, direction) => (rowA, rowB) => {
  const valueA = rowA[column];
  const valueB = rowB[column];
  if (valueA == null || valueB == null) return (valueA == null) - (valueB == null);
  const a = sortValue(valueA);
  const b = sortValue(valueB);
  const order = a < b ? -1 : a > b ? 1 : 0;
  return direction === 'desc' ? -order : order;
};

/** One page of `rows` after search (in `searchKeys`) and sort, with the API's pagination block. */
const toPage = (rows, { page = 1, pageSize = 10, globalSearch = '', sort = [] }, searchKeys) => {
  const query = globalSearch.trim().toLowerCase();
  let matches = query
    ? rows.filter((row) => searchKeys.some((key) => String(row[key] ?? '').toLowerCase().includes(query)))
    : rows;
  if (sort[0]?.col) matches = [...matches].sort(compareBy(sort[0].col, sort[0].dir));
  const totalPages = Math.ceil(matches.length / pageSize);
  return {
    items: matches.slice((page - 1) * pageSize, page * pageSize),
    pagination: { total: matches.length, page, pageSize, totalPages, hasNextPage: page < totalPages, hasPrevPage: page > 1 },
  };
};

// ─── Invoices (POST /{app}/...) ────────────────────────────────────────────────────

const findInvoice = (appId, id) => {
  const invoice = mockApps[appId].invoices.find((row) => row.id === id);
  if (!invoice) throw new MockApiError(404, 'Invoice not found.');
  return invoice;
};

const getInvoices = (appId, { page, pageSize, globalSearch, sort, ...filters }) => {
  // Multi-select filters (e.g. status: ['Settled']); an empty list means no filter
  const rows = mockApps[appId].invoices.filter((invoice) =>
    Object.entries(filters).every(([key, values]) => !values?.length || [].concat(values).includes(invoice[key]))
  );
  const { items, pagination } = toPage(rows, { page, pageSize, globalSearch, sort }, INVOICE_MODULES[appId].columns);
  return { invoices: items, pagination };
};

const getFilterOptions = (appId, { filterKey }) => ({
  options: [...new Set(mockApps[appId].invoices.map((invoice) => invoice[filterKey]))].filter(Boolean).sort(),
});

// The API doesn't send the file's location or parent record in the list
const toAttachmentRow = (attachment) => ({
  attachmentId: attachment.attachmentId,
  fileName: attachment.fileName,
  contentType: attachment.contentType,
  sizeBytes: attachment.sizeBytes,
  description: attachment.description,
  createdDate: attachment.createdDate,
  uploadedBy: attachment.uploadedBy,
  downloadCount: downloads.filter((download) => download.attachmentId === attachment.attachmentId).length,
});

const invoiceHandlers = {
  'get-invoices': getInvoices,
  'get-filter-options': getFilterOptions,
  'get-invoice-details': (appId, { id }) => findInvoice(appId, id),
  'get-ccpp': (appId, { id, page, pageSize }) => {
    const { items, pagination } = toPage(mockApps[appId].ccppByInvoiceId[findInvoice(appId, id).id], { page, pageSize });
    return { ccpp: items, pagination };
  },
  'get-email': (appId, { id }) => mockApps[appId].emailByInvoiceId[findInvoice(appId, id).id],
  'get-attachments': (appId, { id }) => ({
    attachments: mockApps[appId].attachments.filter((attachment) => attachment.parentId === id).map(toAttachmentRow),
  }),
};

// ─── Attachments (POST /attachments/...) ───────────────────────────────────────────

const findAttachment = (attachmentId) => {
  const attachment = Object.values(mockApps)
    .flatMap((app) => app.attachments)
    .find((row) => row.attachmentId === attachmentId);
  if (!attachment) throw new MockApiError(404, 'Attachment not found.');
  return attachment;
};

const getLink = ({ attachmentId, disposition }) => {
  const attachment = findAttachment(attachmentId);
  // Asking for a download link records the download, like the API
  if (disposition === 'attachment') {
    downloads.push({ attachmentId, userId: findSignedInUser()?.userId, downloadedAt: new Date().toISOString() });
  }
  return { attachmentId, disposition, url: attachment.url, fileName: attachment.fileName, contentType: attachment.contentType };
};

const getDownloadHistory = ({ attachmentId, page = 1, pageSize = 10 }) => {
  const attachment = findAttachment(attachmentId);
  const history = downloads
    .filter((download) => download.attachmentId === attachmentId)
    .map(({ userId, downloadedAt }) => {
      const user = users.find((row) => row.userId === userId);
      return { userId, userName: user?.userName ?? '', role: user?.role ?? 'user', downloadedAt };
    });
  const { items, pagination } = toPage(history, { page, pageSize, sort: [{ col: 'downloadedAt', dir: 'desc' }] });
  return { fileName: attachment.fileName, history: items, pagination };
};

// ─── Users (POST /rbac/...) ────────────────────────────────────────────────────────

const USER_SEARCH_KEYS = ['userName', 'email', 'phoneNo', 'role'];

const assertEmailIsFree = (email, exceptUserId) => {
  if (users.some((user) => user.email.toLowerCase() === email.toLowerCase() && user.userId !== exceptUserId)) {
    throw new MockApiError(409, 'A user with this email already exists.');
  }
};

const addUser = ({ roleCode, userName, email, phoneNo }) => {
  assertEmailIsFree(email);
  const userId = String(Math.max(...users.map((user) => Number(user.userId))) + 1);
  users.push({ userId, userName, email, phoneNo, role: roleCode });
  return { userId };
};

const editUser = ({ userId, roleCode, userName, email, phoneNo }) => {
  const user = users.find((row) => row.userId === String(userId));
  if (!user) throw new MockApiError(404, 'User not found.');
  assertEmailIsFree(email, user.userId);
  Object.assign(user, { userName, email, phoneNo, role: roleCode });
  return { userId: user.userId };
};

const deleteUsers = ({ userIds }) => {
  const idsToDelete = userIds.map(String);
  for (let index = users.length - 1; index >= 0; index -= 1) {
    if (idsToDelete.includes(users[index].userId)) users.splice(index, 1);
  }
  return { deleted: idsToDelete.length };
};

const getUsers = (body) => {
  const { items, pagination } = toPage(users, body, USER_SEARCH_KEYS);
  return { users: items, pagination };
};

// ─── Routing ───────────────────────────────────────────────────────────────────────

const handlers = {
  '/auth/verify-access': () => {
    const user = findSignedInUser();
    if (!user) throw new MockApiError(403, `No mock user with the email in VITE_DEV_USER_EMAIL ("${signedInEmail}").`);
    return { userId: user.userId, userName: user.userName, email: user.email, role: user.role };
  },
  '/attachments/get-link': getLink,
  '/attachments/get-download-history': getDownloadHistory,
  '/rbac/get-users': getUsers,
  '/rbac/add-user': addUser,
  '/rbac/edit-user': editUser,
  '/rbac/delete-users': deleteUsers,
};

/** The handler's data for one request, or a MockApiError (unknown endpoints are 404). */
const answer = (url, body) => {
  if (handlers[url]) return handlers[url](body);
  const [, appId, action] = url.split('/');
  if (mockApps[appId] && invoiceHandlers[action]) return invoiceHandlers[action](appId, body);
  throw new MockApiError(404, `Mock API has no endpoint ${url}.`);
};

/** axios adapter: answers `config` from the mock data, as an axios response or a rejected AxiosError. */
export const mockAdapter = async (config) => {
  await new Promise((resolve) => setTimeout(resolve, RESPONSE_DELAY_MS));
  const body = typeof config.data === 'string' ? JSON.parse(config.data) : (config.data ?? {});
  try {
    const data = answer(config.url, body);
    return { data: { success: true, message: 'OK (mock)', data }, status: 200, statusText: 'OK', headers: {}, config };
  } catch (error) {
    if (!(error instanceof MockApiError)) throw error;
    const response = { data: { success: false, message: error.message }, status: error.status, statusText: '', headers: {}, config };
    throw new AxiosError(error.message, AxiosError.ERR_BAD_REQUEST, config, null, response);
  }
};
