import { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { fetchInvoiceAttachments } from '@/services/invoiceService';
import { fetchAttachmentLink } from '@/services/attachmentService';
import { INVOICE_DETAIL_FIELDS } from '@/constants/invoiceConstants';
import { formatFieldValue } from '@/utils/fieldUtils';
import { cn } from '@/lib/utils';
import SectionCard from '@/components/common/SectionCard';
import DetailGrid from '@/components/common/DetailGrid';
import DocumentPreview from '@/components/common/DocumentPreview';
import Button from '@/components/common/Button';
import { PreviewIcon, ReceiptLongIcon } from '@/components/icons';
import DownloadHistory from './DownloadHistory';

/** get-attachments row → DocumentPreview document. */
const toPreviewDocument = (attachment) => ({
  id: attachment.attachmentId,
  name: attachment.fileName,
  date: attachment.createdDate?.slice(0, 10),
  downloadCount: attachment.downloadCount,
});

// A link to show (inline) or download (attachment) one file; stable so the preview only asks again on a new selection
const getAttachmentUrl = (doc, disposition) => fetchAttachmentLink(doc.id, disposition);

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
            onClose={closePreview}
            // TODO: open the source email (get-email) once the API is connected
            onViewEmail={() => console.log('View email of invoice', invoice.id)}
            renderHistory={(doc) => <DownloadHistory attachmentId={doc.id} />}
            className="absolute inset-0"
          />
        </div>
      )}    </div>
  );
};

export default InvoiceDetailsTab;
