import { useContext } from 'react';
import { useOutletContext } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { INVOICE_STATUS_COLORS } from '@/constants/invoiceConstants';
import Typography from '@/components/common/Typography';
import StatusBadge from '@/components/common/StatusBadge';
import Tabs from '@/components/common/Tabs';
import InvoiceDetailsTab from '@/components/invoices/InvoiceDetailsTab';
import InvoiceCcppTab from '@/components/invoices/InvoiceCcppTab';

// TODO: UI only for now. Replace with the invoice from POST /{module}/get-invoice-details (by the `invoiceId`
// URL parameter, which is the record id). These values are a real Rosario GO response.
const SAMPLE_INVOICE = {
  id: 'a0ROS0000000000001',
  invoiceId: 'IN-0000407191',
  firstInvoiceNumber: '1',
  secondInvoiceNumber: '321',
  cuit: null,
  vendorLegalName: 'TRANS JUBECAR 20 DE NOVIEMBRE S.R.L.',
  invoiceDate: '2020-08-21',
  invoiceExpiryDate: null,
  creditNote: null,
  invoiceNoOfLines: null,
  invoiceSubtotal: null,
  invoiceSubtotalWithTax: null,
  countryStation: 'CASC Bolivia',
  stage: 'Pending with VIP',
  status: 'Settled',
  highPriority: null,
  totalPrice: null,
  receptionObservation: null,
  analysedDate: '2020-09-02T19:09:00.000Z',
  settlementNumber: 20366831,
  settlementDate: '2021-03-05T02:04:00.000Z',
  vipDate: null,
  changeOwner: null,
  commercial: null,
};

/** Invoice details of one module: header card (invoice ID, description, status), then the Details and CCPPs tabs. Read only. */
const InvoiceDetails = () => {
  const { appId } = useOutletContext();
  const { t } = useContext(LanguageContext);
  const invoice = SAMPLE_INVOICE;

  const tabs = [
    { value: 'details', label: t('details'), content: <InvoiceDetailsTab invoice={invoice} moduleCode={appId} /> },
    { value: 'ccpps', label: t('ccpps'), content: <InvoiceCcppTab moduleCode={appId} /> },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Header card: invoice ID and description on the left, status on the right */}
      <section className="flex items-start justify-between gap-4 rounded-[12px] border border-border bg-card p-4">
        <div className="flex min-w-0 flex-col gap-1">
          <Typography variant="recordHeading">{invoice.invoiceId}</Typography>
          {/* TODO: placeholder until the backend team confirms which field holds the description */}
          <Typography className="text-foreground">{t('invoiceDescriptionPlaceholder')}</Typography>
        </div>
        <StatusBadge label={invoice.status} color={INVOICE_STATUS_COLORS[invoice.status] ?? 'neutral'} size="large" />
      </section>

      <Tabs tabs={tabs} />
    </div>
  );
};

export default InvoiceDetails;
