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

/**
 * Who downloaded one attachment and when, newest first: POST /attachments/get-download-history
 * { attachmentId, page, pageSize } → { fileName, history: [{ userId, userName, role, downloadedAt }], pagination }.
 */
export const fetchDownloadHistory = async (attachmentId, { page, pageSize }) => {
  const response = await apiClient.post('/attachments/get-download-history', { attachmentId, page, pageSize });
  return response.data.data;
};
