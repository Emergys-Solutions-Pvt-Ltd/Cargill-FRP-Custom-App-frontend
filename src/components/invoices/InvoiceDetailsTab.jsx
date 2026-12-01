import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { INVOICE_DETAIL_FIELDS } from '@/constants/invoiceConstants';
import { formatFieldValue } from '@/utils/fieldUtils';
import { cn } from '@/lib/utils';
import SectionCard from '@/components/common/SectionCard';
import DetailGrid from '@/components/common/DetailGrid';
import DocumentPreview from '@/components/common/DocumentPreview';
import Button from '@/components/common/Button';
import { PreviewIcon, ReceiptLongIcon } from '@/components/icons';

// TODO: UI only for now. Load the invoice's files from POST /{module}/get-attachments (each opened through
// /attachments/get-link) as [{ id, name, url, type, pageCount, date }]. Empty until then ("No file to preview").
const INVOICE_DOCUMENTS = [];

/**
 * Details tab of an invoice: the "Invoice Details" card with all of the module's fields; "Document Preview" opens
 * the preview panel beside it. The panel takes the card's height (the document scrolls inside its viewer), so a
 * long document never makes the page taller.
 */
const InvoiceDetailsTab = ({ invoice, moduleCode }) => {
  const { t } = useContext(LanguageContext);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const booleanLabels = { yes: t('yes'), no: t('no') };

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
        // Large screens: the panel fills the row's height, which the details card sets. Small screens: stacked, fixed height.
        <div className="relative h-[600px] lg:h-auto">
          <DocumentPreview
            documents={INVOICE_DOCUMENTS}
            onClose={() => setIsPreviewOpen(false)}
            // TODO: open the source email (get-email) and the history once the API is connected
            onViewEmail={() => console.log('View email of invoice', invoice.id)}
            onViewHistory={() => console.log('View history of invoice', invoice.id)}
            className="absolute inset-0"
          />
        </div>
      )}
    </div>
  );
};

export default InvoiceDetailsTab;
