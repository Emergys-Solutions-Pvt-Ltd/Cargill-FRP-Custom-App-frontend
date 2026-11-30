// What the invoice list shows for each module (keyed by app id, see APPS in utils/appHelper.js).
// `columns` are keys of INVOICE_COLUMNS (components/invoices/invoiceColumns.jsx), in display order.
export const INVOICE_MODULES = {
  GP: {
    titleKey: 'gpRequestsTitle',
    columns: ['id', 'emailReceptionDate', 'status', 'invoice1a', 'invoice2a', 'countryStation', 'vendorName', 'cuit'],
  },
  sjo: {
    titleKey: 'sjoRequestsTitle',
    columns: ['id', 'receptionDate', 'emailReceptionDate', 'invoice1a', 'invoice2a', 'countryStation', 'vendorName', 'cuit', 'status'],
  },
  rospbu: {
    titleKey: 'rospbuRequestsTitle',
    columns: ['id', 'emailReceptionDate', 'status', 'invoice1a', 'invoice2a', 'countryBusiness', 'vendorName', 'taxId'],
  },
};
