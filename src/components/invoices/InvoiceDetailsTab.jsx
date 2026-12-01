import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { INVOICE_DETAIL_FIELDS } from '@/constants/invoiceConstants';
import { formatFieldValue } from '@/utils/fieldUtils';
import SectionCard from '@/components/common/SectionCard';
import DetailGrid from '@/components/common/DetailGrid';
import Button from '@/components/common/Button';
import { PreviewIcon, ReceiptLongIcon } from '@/components/icons';

/** Details tab of an invoice: the "Invoice Details" card with the module's fields and the Document Preview link. */
const InvoiceDetailsTab = ({ invoice, moduleCode }) => {
  const { t } = useContext(LanguageContext);
  const booleanLabels = { yes: t('yes'), no: t('no') };

  const detailItems = INVOICE_DETAIL_FIELDS.filter((field) => field.modules.includes(moduleCode)).map((field) => ({
    key: field.key,
    label: t(field.labelKey),
    value: formatFieldValue(invoice[field.key], field.type, booleanLabels),
  }));

  return (
    <SectionCard
      icon={<ReceiptLongIcon />}
      title={t('invoiceDetails')}
      actions={
        // TODO: opens the document preview once it is built (get-attachments / attachments/get-link)
        <Button
          text={t('documentPreview')}
          icon={<PreviewIcon />}
          variant="outline"
          color="cancel"
          className="h-auto border-transparent bg-transparent px-0 text-link hover:bg-transparent hover:underline"
        />
      }
    >
      <DetailGrid items={detailItems} />
    </SectionCard>
  );
};

export default InvoiceDetailsTab;
