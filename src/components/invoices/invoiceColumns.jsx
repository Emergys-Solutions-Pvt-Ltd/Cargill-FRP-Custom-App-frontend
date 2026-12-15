import { Link } from 'react-router-dom';
// Status chip turned off for now (see the status column below); uncomment both imports to bring it back
// import StatusBadge from '@/components/common/StatusBadge';
// import { INVOICE_STATUS_COLORS } from '@/constants/invoiceConstants';
import { formatDateTime } from '@/utils/dateUtils';

// Every invoice-list column, defined once. The key is the API field (also used as the sort column).
const INVOICE_COLUMNS = {
  invoiceId: { headerKey: 'invoiceId' },
  receptionDate: { headerKey: 'receptionDate', isDateTime: true },
  emailReceptionDate: { headerKey: 'emailReceptionDate', isDateTime: true },
  firstInvoiceNumber: { headerKey: 'firstInvoiceColumn' },
  secondInvoiceNumber: { headerKey: 'secondInvoiceColumn' },
  countryStation: { headerKey: 'countryStation' },
  countryBusiness: { headerKey: 'countryBusiness' },
  vendorName: { headerKey: 'vendorName' },
  cuit: { headerKey: 'cuit' },
  taxId: { headerKey: 'taxId' },
  status: { headerKey: 'status' },
};

/**
 * DataTable columns for the given column keys (see INVOICE_MODULES in constants/invoiceConstants.js).
 * The invoice ID links to the invoice (by its record `id`); dates are formatted; the status is plain text (its StatusBadge chip is commented out for now).
 */
export const buildInvoiceColumns = (columnKeys, { t, appId }) =>
  columnKeys.map((key) => {
    const { headerKey, isDateTime } = INVOICE_COLUMNS[key];
    const column = { key, header: t(headerKey) };

    if (key === 'invoiceId') {
      column.render = (invoice) => (
        <Link to={`/app/${appId}/invoices/${invoice.id}`} className="text-link hover:underline">
          {invoice.invoiceId}
        </Link>
      );
    }
    if (isDateTime) {
      column.render = (invoice) => formatDateTime(invoice[key]) || '-';
    }
    // Long vendor names are cut with "..."; the full name shows on hover
    if (key === 'vendorName') {
      column.render = (invoice) => (
        <span className="block max-w-32 truncate" title={invoice.vendorName}>
          {invoice.vendorName || '-'}
        </span>
      );
    }
    // Status chip turned off for now: the status shows as plain text. Uncomment (and the imports above) to bring it back.
    // if (key === 'status') {
    //   column.render = (invoice) => (
    //     <StatusBadge label={invoice.status} color={INVOICE_STATUS_COLORS[invoice.status] ?? 'neutral'} />
    //   );
    // }
    return column;
  });
