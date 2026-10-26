import React, { useContext, useState } from 'react';
import { FileText, Mail, X } from 'lucide-react';
import { LanguageContext } from '../context/LanguageContext';
import SourceEmailPreview from './SourceEmailPreview';

/**
 * Right-hand PDF panel of the Invoice Details page:
 *   File Name : IN-0001065698.pdf                     [PDF] [Email] [Close]
 *   browser PDF viewer with the page-thumbnail sidebar (navpanes=1) and toolbar
 * Signed attachment URLs are same-origin (/api/files/...), so the browser viewer can frame them.
 * [Email] previews the email the invoice was received through (invoice.sourceEmail).
 */
const InvoicePdfViewer = ({ invoice, attachments, selectedId, onSelect, onClose }) => {
  const { t } = useContext(LanguageContext);
  const [emailOpen, setEmailOpen] = useState(false);

  const current = attachments.find((a) => a.id === selectedId) || attachments[0];

  const openPdf = () => current && window.open(current.url, '_blank', 'noopener');

  const sourceEmail = invoice.sourceEmail;

  const showAttachment = (id) => {
    onSelect(id);
    setEmailOpen(false);
  };

  return (
    <div className="pdf-panel">
      <div className="pdf-panel-header">
        <div className="pdf-panel-file">
          <span>{t('fileName', 'File Name')} :</span>
          {attachments.length > 1 ? (
            <select
              className="pdf-panel-select"
              value={current?.id ?? ''}
              onChange={(e) => onSelect(Number(e.target.value))}
              aria-label={t('fileName', 'File Name')}
            >
              {attachments.map((a) => (
                <option key={a.id} value={a.id}>{a.fileName}</option>
              ))}
            </select>
          ) : (
            <strong>{current?.fileName || '–'}</strong>
          )}
        </div>
        <div className="pdf-panel-actions">
          <button type="button" className="pdf-icon pdf" title={t('openPdf', 'Open PDF in a new tab')} onClick={openPdf} disabled={!current}>
            <FileText size={18} />
          </button>
          <button
            type="button"
            className="pdf-icon mail"
            title={sourceEmail ? t('viewSourceEmail', 'View the email this invoice was received through') : t('noSourceEmail', 'This invoice was not received by email')}
            onClick={() => setEmailOpen(true)}
            disabled={!sourceEmail}
          >
            <Mail size={18} />
          </button>
          {onClose && (
            <button type="button" className="pdf-icon" title={t('closePreview', 'Close preview')} onClick={onClose}>
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {current ? (
        <iframe
          key={current.id}
          className="pdf-panel-frame"
          src={`${current.url}#toolbar=1&navpanes=1&view=FitH`}
          title={current.fileName}
        />
      ) : (
        <div className="pdf-panel-empty">{t('noPdf', 'No PDF attached to this invoice.')}</div>
      )}

      {emailOpen && sourceEmail && (
        <SourceEmailPreview email={sourceEmail} onClose={() => setEmailOpen(false)} onSelectAttachment={showAttachment} />
      )}
    </div>
  );
};

export default InvoicePdfViewer;
