import { Link } from 'react-router-dom';
import StatusBadge from '@/components/common/StatusBadge';

// Every invoice-list column, defined once. `field` is the API field shown (default: the column key);
// countryBusiness / taxId are other labels for countryStation / cuit (used by the LATAM module).
const INVOICE_COLUMNS = {
  id: { headerKey: 'invoiceId' },
  receptionDate: { headerKey: 'receptionDate' },
  emailReceptionDate: { headerKey: 'emailReceptionDate' },
  invoice1a: { headerKey: 'firstInvoiceColumn' },
  invoice2a: { headerKey: 'secondInvoiceColumn' },
  countryStation: { headerKey: 'countryStation' },
  countryBusiness: { headerKey: 'countryBusiness', field: 'countryStation' },
  vendorName: { headerKey: 'vendorName' },
  cuit: { headerKey: 'cuit' },
  taxId: { headerKey: 'taxId', field: 'cuit' },
  status: { headerKey: 'status' },
};

/**
 * DataTable columns for the given column keys (see constants/invoiceModules.js).
 * The invoice ID links to the invoice; the status is shown as a StatusBadge.
 */
export const buildInvoiceColumns = (columnKeys, { t, appId, statusLabel, statusColor }) =>
  columnKeys.map((key) => {
    const { headerKey, field = key } = INVOICE_COLUMNS[key];
    const column = { key: field, header: t(headerKey) };

    if (key === 'id') {
      column.render = (invoice) => (
        <Link to={`/app/${appId}/invoices/${invoice.id}`} className="text-link hover:underline">
          {invoice.id}
        </Link>
      );
    }
    // Long vendor names are cut with "..."; the full name shows on hover
    if (key === 'vendorName') {
      column.render = (invoice) => (
        <span className="block max-w-32 truncate" title={invoice.vendorName}>
          {invoice.vendorName || '-'}
        </span>
      );
    }
    if (key === 'status') {
      column.render = (invoice) => <StatusBadge label={statusLabel(invoice.status)} color={statusColor(invoice.status)} />;
    }
    return column;
  });
