import { useCallback, useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { fetchInvoiceAttachments } from '@/services/invoiceService';
import { fetchAttachmentLink, getAttachmentErrorReason } from '@/services/attachmentService';
import { INVOICE_DETAIL_FIELDS } from '@/constants/invoiceConstants';
import { formatFieldValue } from '@/utils/invoiceDetailsUtils';
import { cn } from '@/lib/utils';
import SectionCard from '@/components/common/SectionCard';
import DetailGrid from '@/components/common/DetailGrid';
import DocumentPreview from '@/components/common/DocumentPreview';
import Button from '@/components/common/Button';
import { PreviewIcon, ReceiptLongIcon } from '@/components/icons';
import DownloadHistory from './DownloadHistory';
import InvoiceEmailModal from './InvoiceEmailModal';

/** True for files the browser can show in the preview frame (PDFs and images); an unknown type is tried. */
const isPreviewableType = (contentType) =>
  !contentType || contentType === 'application/pdf' || contentType.startsWith('image/');

/** get-attachments row → DocumentPreview document. */
const toPreviewDocument = (attachment) => ({
  id: attachment.attachmentId,
  name: attachment.fileName,
  date: attachment.createdDate?.slice(0, 10),
  downloadCount: attachment.downloadCount,
  canPreview: isPreviewableType(attachment.contentType),
});

// Message keys for the get-link failures the user can act on (see getAttachmentErrorReason)
const ATTACHMENT_ERROR_MESSAGE_KEYS = {
  attachmentNotFound: 'attachmentRemoved',
  fileNotFound: 'fileUnavailable',
};

/**
 * Details tab of an invoice: the "Invoice Details" card with all of the module's fields; "Document Preview" opens
 * the preview panel beside it. The panel takes the card's height (the document scrolls inside its viewer), so a
 * long document never makes the page taller.
 */
const InvoiceDetailsTab = ({ invoice, moduleCode }) => {
  const { t } = useContext(LanguageContext);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [isLoadingDocuments, setIsLoadingDocuments] = useState(false);
  const [isEmailOpen, setIsEmailOpen] = useState(false);
  const booleanLabels = { yes: t('yes'), no: t('no') };

  // The invoice's files are loaded when the preview opens
  useEffect(() => {
    if (!isPreviewOpen) return undefined;
    let isCurrent = true;
    setIsLoadingDocuments(true);
    fetchInvoiceAttachments(moduleCode, invoice.id)
      .then((attachments) => isCurrent && setDocuments(attachments.map(toPreviewDocument)))
      .catch((error) => {
        console.error('Failed to fetch invoice attachments', error);
        if (isCurrent) setDocuments([]);
      })
      .finally(() => isCurrent && setIsLoadingDocuments(false));
    return () => {
      isCurrent = false;
    };
  }, [isPreviewOpen, moduleCode, invoice.id]);

  // A link to show (inline) or download (attachment) one file; stable so the preview only asks again on a new selection
  const getAttachmentUrl = useCallback(async (attachmentId, disposition) => {
    try {
      const url = await fetchAttachmentLink(attachmentId, disposition);
      // Asking for a download link is what records the download, so the History bubble counts it now
      if (disposition === 'attachment') {
        setDocuments((current) =>
          current.map((doc) => (doc.id === attachmentId ? { ...doc, downloadCount: (doc.downloadCount ?? 0) + 1 } : doc))
        );
      }
      return url;
    } catch (error) {
      // Deleted, or no longer on an FRP invoice: drop it from the list (the preview moves to the next file)
      if (getAttachmentErrorReason(error) === 'attachmentNotFound') {
        setDocuments((current) => current.filter((doc) => doc.id !== attachmentId));
      }
      throw error;
    }
  }, []);

  const getAttachmentErrorMessage = (error) => {
    const messageKey = ATTACHMENT_ERROR_MESSAGE_KEYS[getAttachmentErrorReason(error)];
    return messageKey && t(messageKey);
  };

  // Forget the files on close, so a reopened preview starts empty and only asks for links to the freshly loaded list
  const closePreview = () => {
    setIsPreviewOpen(false);
    setDocuments([]);
  };

  const detailItems = INVOICE_DETAIL_FIELDS.filter((field) => field.modules.includes(moduleCode)).map((field) => ({
    key: field.key,
    label: t(field.labelKey),
    value: formatFieldValue(invoice[field.key], field.type, booleanLabels),
  }));

  return (
    <div className={cn('grid gap-4', isPreviewOpen && 'lg:grid-cols-2')}>
      <SectionCard
        icon={<ReceiptLongIcon />}
        title={t('invoiceDetails')}
        actions={
          !isPreviewOpen && (
            <Button
              text={t('documentPreview')}
              icon={<PreviewIcon />}
              variant="outline"
              color="cancel"
              onClick={() => setIsPreviewOpen(true)}
              className="h-auto border-transparent bg-transparent px-0 text-link hover:bg-transparent hover:underline"
            />
          )
        }
      >
        <DetailGrid items={detailItems} className={cn(isPreviewOpen && 'lg:grid-cols-2 xl:grid-cols-3')} />
      </SectionCard>

      {isPreviewOpen && (
        // Large screens: the panel fills the row's height, which the details card sets (at least 600px, so a short card
        // still leaves room for the document). Small screens: stacked below the card, 600px high.
        <div className="relative h-[600px] lg:h-auto lg:min-h-[600px]">
          <DocumentPreview
            documents={documents}
            isLoading={isLoadingDocuments}
            getDocumentUrl={getAttachmentUrl}
            getErrorMessage={getAttachmentErrorMessage}
            onClose={closePreview}
            onViewEmail={() => setIsEmailOpen(true)}
            renderHistory={(doc) => <DownloadHistory attachmentId={doc.id} />}
            className="absolute inset-0"
          />
        </div>
      )}

      <InvoiceEmailModal
        open={isEmailOpen}
        onOpenChange={setIsEmailOpen}
        moduleCode={moduleCode}
        invoiceRecordId={invoice.id}
      />
    </div>
  );
};

export default InvoiceDetailsTab;
