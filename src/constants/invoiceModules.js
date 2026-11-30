// What the invoice list shows for each module (keyed by app id, see APPS in utils/appHelper.js).
// `columns` are keys of INVOICE_COLUMNS (components/invoices/invoiceColumns.jsx), in display order.
export const INVOICE_MODULES = {
  rso: {
    titleKey: 'rsoRequestsTitle',
    columns: ['id', 'emailReceptionDate', 'status', 'invoice1a', 'invoice2a', 'countryStation', 'vendorName', 'cuit'],
  },
  fp: {
    titleKey: 'fpRequestsTitle',
    columns: ['id', 'receptionDate', 'emailReceptionDate', 'invoice1a', 'invoice2a', 'countryStation', 'vendorName', 'cuit', 'status'],
  },
  lfp: {
    titleKey: 'lfpRequestsTitle',
    columns: ['id', 'emailReceptionDate', 'status', 'invoice1a', 'invoice2a', 'countryBusiness', 'vendorName', 'taxId'],
  },
};
