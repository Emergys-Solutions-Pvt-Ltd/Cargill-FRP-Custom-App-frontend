import React, { useCallback, useContext, useEffect, useId, useState } from 'react';
import { useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, Eye, MonitorPlay } from 'lucide-react';
import { apiClient } from '../../services/network.service';
import { LanguageContext } from '../../context/LanguageContext';
import { useStatuses } from '../../services/statuses';
import InvoicePdfViewer from '../../components/InvoicePdfViewer';
import NotFound from '@/components/common/NotFound';

/** Label + value; the label is linked to the value (id / htmlFor) for screen readers. */
const Field = ({ label, children }) => {
  const id = useId();
  return (
    <div className="su-field">
      <label htmlFor={id}>{label}</label>
      {React.cloneElement(children, { id })}
    </div>
  );
};

const ReadOnly = ({ id, value }) => <output id={id} className="su-readonly">{value || '–'}</output>;

/**
 * Page 2 of every app: Invoice Details (read only).
 *   Default - "Read only" fieldset across the full width: [invoice number | process name] header,
 *             workflow fields, invoice information
 *   Preview - the fieldset narrows and the PDF viewer (attachment switcher, open / email) opens on the right
 * Invoices are created and changed in Invoice Processing.
 */
const InvoiceDetails = () => {
  const { invoiceId } = useParams();
  const { appId, appName } = useOutletContext();
  const { t } = useContext(LanguageContext);
  const { statusLabel } = useStatuses();
  const navigate = useNavigate();

  const [invoice, setInvoice] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [isNotFound, setIsNotFound] = useState(false);
  const [selectedAttachmentId, setSelectedAttachmentId] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const loadInvoice = useCallback(async () => {
    try {
      const response = await apiClient.get(`/invoices/${encodeURIComponent(invoiceId)}`);
      setInvoice(response.data);
      setSelectedAttachmentId((current) =>
        response.data.attachments.some((a) => a.id === current) ? current : response.data.attachments[0]?.id ?? null
      );
    } catch (err) {
      if (err.response?.status === 404) setIsNotFound(true);
      setLoadError(err.response?.data?.message || 'Failed to load the invoice');
    }
  }, [invoiceId]);

  useEffect(() => {
    loadInvoice();
  }, [loadInvoice]);

  if (isNotFound) {
    return <NotFound />;
  }
  if (loadError) {
    return <div className="form-error">{loadError}</div>;
  }
  if (!invoice) {
    return <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>{t('loadingInvoiceDetails', 'Loading invoice details...')}</div>;
  }

  return (
    <div>
      <div className="flex-between" style={{ marginBottom: '0.9rem', gap: '1rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-outline" onClick={() => navigate(`/app/${appId}/invoices`)}>
          <ArrowLeft size={15} /> {t('backToInvoicesOf', { app: appName })}
        </button>
      </div>

      <div className={`details-split ${previewOpen ? 'with-preview' : ''}`}>
        <fieldset className="su-fieldset">
          <legend style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Eye size={16} /> {t('readOnly', 'Read only')}
          </legend>

          {!previewOpen && (
            <div className="su-toolbar">
              <button type="button" className="btn-link-preview" onClick={() => setPreviewOpen(true)}>
                <MonitorPlay size={16} /> {t('preview', 'Preview')}
              </button>
            </div>
          )}

          <div className="su-header">
            <div title={invoice.id}>{invoice.invoiceNumber}</div>
            <div>{invoice.process?.name || t('noProcess', 'No process')}</div>
          </div>

          <div className="su-body">
            <div className="su-grid">
              <Field label={t('origin', 'Origin')}><ReadOnly value={invoice.origin?.name} /></Field>
              <Field label={t('destination', 'Destination')}><ReadOnly value={invoice.destination?.name} /></Field>

              <Field label={t('status', 'Status')}><ReadOnly value={statusLabel(invoice.status)} /></Field>
              <Field label={t('stage', 'Stage')}><ReadOnly value={invoice.stage?.name} /></Field>

              <Field label={t('claimNumber', 'Claim Number')}><ReadOnly value={invoice.claimNumber} /></Field>
              <Field label={t('additionalInfo', 'Additional Info.')}><ReadOnly value={invoice.additionalInfo} /></Field>

              <Field label={t('emailReceptionDate', 'Email Reception Date')}><ReadOnly value={invoice.emailReceptionDateTime} /></Field>
              <Field label={t('process', 'Process')}><ReadOnly value={invoice.process?.name} /></Field>

              <Field label={t('filenetId', 'ID FileNet')}><ReadOnly value={invoice.filenetId} /></Field>
              <Field label={t('assignedUser', 'Assigned User')}><ReadOnly value={invoice.assignedUser?.name} /></Field>
            </div>

            <div className="su-section-title">{t('invoiceInformation', 'Invoice information')}</div>
            <div className="su-grid">
              <Field label={t('vendorName', 'Vendor')}><ReadOnly value={invoice.vendorLegalName} /></Field>
              <Field label={t('cuit', 'CUIT')}><ReadOnly value={invoice.cuit} /></Field>
              <Field label={t('firstInvoice', '1a Invoice')}><ReadOnly value={invoice.invoice1a} /></Field>
              <Field label={t('secondInvoice', '2a Invoice')}><ReadOnly value={invoice.invoice2a} /></Field>
              <Field label={t('invoiceDate', 'Invoice Date')}><ReadOnly value={invoice.invoiceDate} /></Field>
              <Field label={t('receptionDate', 'Reception Date')}><ReadOnly value={invoice.receptionDate} /></Field>
              <Field label={t('countryStation', 'Country Station')}><ReadOnly value={invoice.countryStation} /></Field>
              <Field label={t('invoiceSubtotalWithTax', 'Subtotal with Tax')}>
                <ReadOnly value={invoice.invoiceSubtotalWithTax ? `$${invoice.invoiceSubtotalWithTax}` : null} />
              </Field>
            </div>
          </div>
        </fieldset>

        {/* Right: PDF viewer, only after Preview is clicked */}
        {previewOpen && (
          <InvoicePdfViewer
            invoice={invoice}
            attachments={invoice.attachments}
            selectedId={selectedAttachmentId}
            onSelect={setSelectedAttachmentId}
            onClose={() => setPreviewOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

export default InvoiceDetails;
