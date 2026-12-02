import { apiClient } from './network.service';

/**
 * Short-lived signed link to one invoice attachment (it expires after a few minutes, so ask for a new one each time):
 * POST /attachments/get-link { attachmentId, disposition }. `disposition`: 'inline' to show it (e.g. as an iframe
 * src), 'attachment' to download it (the backend records downloads in the download history). Returns the URL.
 */
export const fetchAttachmentLink = async (attachmentId, disposition) => {
  const response = await apiClient.post('/attachments/get-link', { attachmentId, disposition });
  return response.data.data.url;
};

// The backend's two 404s of get-link, which it tells apart only by message
const ATTACHMENT_ERRORS_BY_MESSAGE = {
  'Attachment not found.': 'attachmentNotFound', // deleted, or not on an FRP invoice: drop it from the list
  'File not found.': 'fileNotFound', // the record has no stored file: show it as unavailable
};

/** Why a get-link call failed: 'attachmentNotFound', 'fileNotFound', or null for any other error. */
export const getAttachmentErrorReason = (error) =>
  error.response?.status === 404 ? (ATTACHMENT_ERRORS_BY_MESSAGE[error.response.data?.message] ?? null) : null;

/**
 * Who downloaded one attachment and when, newest first: POST /attachments/get-download-history
 * { attachmentId, page, pageSize } → { fileName, history: [{ userId, userName, role, downloadedAt }], pagination }.
 */
export const fetchDownloadHistory = async (attachmentId, { page, pageSize }) => {
  const response = await apiClient.post('/attachments/get-download-history', { attachmentId, page, pageSize });
  return response.data.data;
};
