import { useContext, useEffect, useState } from 'react';
import { useOutletContext, useParams } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { RequestTabsContext } from '@/context/RequestTabsContext';
import { fetchInvoiceDetails } from '@/services/invoiceService';
import { INVOICE_STATUS_COLORS } from '@/constants/invoiceConstants';
import Typography from '@/components/common/Typography';
import StatusBadge from '@/components/common/StatusBadge';
import Tabs from '@/components/common/Tabs';
import NotFound from '@/components/common/NotFound';
import InvoiceDetailsTab from '@/components/invoices/InvoiceDetailsTab';
import InvoiceCcppTab from '@/components/invoices/InvoiceCcppTab';

// What happens with a failed load: a missing invoice (404) or a malformed id in the URL (422) is "Page not found"
const NOT_FOUND_STATUSES = [404, 422];

/**
 * Invoice details of one module, loaded by the record id in the URL: header card (invoice ID, description, status),
 * then the Details and CCPPs tabs. Read only.
 */
const InvoiceDetails = () => {
  const { appId } = useOutletContext();
  const { invoiceId: recordId } = useParams();
  const { t } = useContext(LanguageContext);
  const { openTicketTab } = useContext(RequestTabsContext);

  const [invoice, setInvoice] = useState(null);
  const [loadState, setLoadState] = useState('loading'); // 'loading' | 'loaded' | 'notFound' | 'error'

  useEffect(() => {
    let isCurrent = true;
    setLoadState('loading');
    fetchInvoiceDetails(appId, recordId)
      .then((details) => {
        if (!isCurrent) return;
        setInvoice(details);
        setLoadState('loaded');
        openTicketTab({ id: recordId, label: details.invoiceId });
      })
      .catch((error) => {
        if (!isCurrent) return;
        console.error('Failed to fetch invoice details', error);
        setLoadState(NOT_FOUND_STATUSES.includes(error.response?.status) ? 'notFound' : 'error');
      });
    return () => {
      isCurrent = false;
    };
  }, [appId, recordId, openTicketTab]);

  if (loadState === 'notFound') return <NotFound />;
  if (loadState !== 'loaded') {
    return (
      <Typography className="py-10 text-center text-muted-foreground">
        {loadState === 'loading' ? t('loadingInvoiceDetails') : t('invoiceLoadFailed')}
      </Typography>
    );
  }

  const tabs = [
    { value: 'details', label: t('details'), content: <InvoiceDetailsTab invoice={invoice} moduleCode={appId} /> },
    {
      value: 'ccpps',
      label: t('ccpps'),
      content: <InvoiceCcppTab moduleCode={appId} invoiceRecordId={invoice.id} />,
    },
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
