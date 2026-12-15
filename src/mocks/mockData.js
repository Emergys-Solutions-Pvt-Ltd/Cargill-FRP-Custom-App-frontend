// Sample data for the mock API (VITE_USE_MOCK_API=true): users, invoices of the three apps, their CCPP lines,
// emails, attachments and download history. Made up for local UI work without a backend; same shapes as the API.

const VENDORS = [
  'Transportes del Sur S.A.',
  'Logística Pampa S.R.L.',
  'Fletes Rosario S.A.',
  'Camiones Andes S.A.',
  'Cargas Litoral S.R.L.',
  'Ruta 9 Transportes S.A.',
];
const COUNTRY_STATIONS = ['Rosario', 'Venado Tuerto', 'Rufino', 'Maria Teresa', 'Monte Buey', 'Jesus Maria'];
const COUNTRY_BUSINESSES = ['Argentina', 'Brasil', 'Paraguay', 'Uruguay'];
const STATUSES = ['Pending', 'Validated', 'Included', 'CS ERP Approved', 'Settled'];
const STAGES = ['Reception', 'Analysis', 'Validation', 'Settlement'];
const PRODUCTS = ['Soja', 'Maíz', 'Trigo', 'Girasol'];

const INVOICES_PER_APP = 12;
// The first invoice of each app has enough CCPP lines for two pages (8 per page)
const FIRST_INVOICE_CCPP_LINES = 10;

// Record id prefixes and invoice number ranges per app (record ids look like the API's, e.g. a0ROS0000000000001)
const APP_KEYS = {
  rso: { recordPrefix: 'a0ROS', attachmentPrefix: '00PROS', invoiceNumberStart: 2300000 },
  fp: { recordPrefix: 'a0FRP', attachmentPrefix: '00PFRP', invoiceNumberStart: 4070000 },
  lfp: { recordPrefix: 'a0LFP', attachmentPrefix: '00PLFP', invoiceNumberStart: 2950000 },
};

const padNumber = (number, length) => String(number).padStart(length, '0');

/** ISO date-time `days` before 30 Nov 2026 (UTC). */
const daysBefore = (days, hour = 16) => new Date(Date.UTC(2026, 10, 30 - days, hour, 15)).toISOString();

/** Date only ("2026-11-02"), `days` before 30 Nov 2026. */
const dateBefore = (days) => daysBefore(days).slice(0, 10);

export const mockUsers = [
  { userId: '1', userName: 'Local Admin', email: 'admin@cargill.local', phoneNo: '+910000000001', role: 'sysadmin' },
  { userId: '2', userName: 'Guido Paladino', email: 'guido_paladino@cargill.local', phoneNo: '+910000000002', role: 'user' },
  { userId: '3', userName: 'Veronica Cavalleri', email: 'veronica_cavalleri@cargill.local', phoneNo: '+910000000003', role: 'user' },
  { userId: '4', userName: 'Lucia Fernandez', email: 'lucia_fernandez@cargill.local', phoneNo: '+910000000004', role: 'user' },
  { userId: '5', userName: 'Martin Gomez', email: 'martin_gomez@cargill.local', phoneNo: '', role: 'user' },
  { userId: '6', userName: 'Sofia Ramirez', email: 'sofia_ramirez@cargill.local', phoneNo: '+910000000006', role: 'sysadmin' },
];

const buildCcppLine = (invoice, lineNumber) => {
  const km = 120 + lineNumber * 15;
  const tons = 28 + (lineNumber % 3);
  const rate = 950 + lineNumber * 10;
  const kmFc = km + (lineNumber % 2) * 5;
  const tonsFc = tons;
  const rateFc = rate + (lineNumber % 3) * 5;
  const product = PRODUCTS[lineNumber % PRODUCTS.length];
  const tripDate = dateBefore(lineNumber + 5);
  return {
    id: `${invoice.id}-L${padNumber(lineNumber, 2)}`,
    // Rosario GO
    cuit: invoice.cuit,
    ccpp: `CCPP-${padNumber(lineNumber, 6)}`,
    countryStation: invoice.countryStation,
    tpDoc: 'CP',
    nroDoc: `0001-${padNumber(10000 + lineNumber, 8)}`,
    dtDeparture: tripDate,
    dtRecep: dateBefore(lineNumber + 4),
    origin: COUNTRY_STATIONS[lineNumber % COUNTRY_STATIONS.length],
    destination: 'Puerto San Martín',
    product,
    carrier: invoice.vendorName,
    truckLicensePlate: `AB${padNumber(100 + lineNumber, 3)}CD`,
    trailerLicensePlate: `AC${padNumber(200 + lineNumber, 3)}EF`,
    kmSoe: km,
    tnSoe: tons,
    unitPriceSoe: rate,
    tnFc: tonsFc,
    unitPriceFc: rateFc,
    transfer: lineNumber % 4 === 0 ? 'Sí' : 'No',
    subtotalLine: tons * rate,
    tnDifference: tonsFc - tons,
    priceDifference: rateFc - rate,
    // LATAM
    taxId: invoice.taxId,
    idViaje: `VJ-${padNumber(5000 + lineNumber, 6)}`,
    fechaViaje: tripDate,
    countryBusiness: invoice.countryBusiness,
    addressBook: `${40000 + lineNumber}`,
    transportista: invoice.vendorName,
    origen: COUNTRY_STATIONS[lineNumber % COUNTRY_STATIONS.length],
    producto: product,
    destino: 'Puerto San Martín',
    codProducto: `P${padNumber(lineNumber % PRODUCTS.length, 3)}`,
    tarifa: rate,
    tarifaFc: rateFc,
    tarifaDifference: rateFc - rate,
    // Freight Processing
    docLegal: `0001-${padNumber(20000 + lineNumber, 8)}`,
    loadFicha: `LF-${padNumber(lineNumber, 5)}`,
    fecha: tripDate,
    bpName: invoice.vendorName,
    bp: `${70000 + lineNumber}`,
    tipoOperFlete: lineNumber % 2 ? 'Corto' : 'Largo',
    emitDocLegal: invoice.vendorName,
    valor: tons * rate,
    tarifaUnitaria: rate,
    tarifaUnitariaDifference: rateFc - rate,
    tarifaUnitariaFc: rateFc,
    addressTrans: `Ruta ${lineNumber + 5}, km ${km}`,
    // Shared by several apps
    status: lineNumber % 3 === 0 ? 'Observado' : 'OK',
    km,
    toneladas: tons,
    kmFc,
    toneladasFc: tonsFc,
    kmDifference: kmFc - km,
    toneladasDifference: tonsFc - tons,
    observation: lineNumber % 3 === 0 ? 'Diferencia de kilómetros' : null,
    cbsObservation: lineNumber % 3 === 0 ? 'Revisar tarifa' : null,
    cbsObsQuestion: lineNumber % 3 === 0 ? '¿Se aplicó la tarifa vigente?' : null,
    cbsQuestionAnswers: lineNumber % 3 === 0 ? 'Sí, tarifa de noviembre' : null,
    subtotal: tons * rate,
    adminObservation: null,
    commercialObservation: lineNumber % 5 === 0 ? 'Aprobado por comercial' : null,
  };
};

/** One invoice with every list and Details field the three apps use (each app shows only its own fields). */
const buildInvoice = (appId, number) => {
  const { recordPrefix, invoiceNumberStart } = APP_KEYS[appId];
  const index = number - 1;
  const vendor = VENDORS[index % VENDORS.length];
  const amount = 150000 + number * 12500;
  const tax = Math.round(amount * 0.21);
  const lineCount = number === 1 ? FIRST_INVOICE_CCPP_LINES : 2 + (number % 4);
  return {
    id: `${recordPrefix}${padNumber(number, 13)}`,
    invoiceId: `IN-${padNumber(invoiceNumberStart + number, 10)}`,
    // The last invoice has no email reception date, like some real ones (shows "-")
    emailReceptionDate: number === INVOICES_PER_APP ? null : daysBefore(number * 2),
    receptionDate: daysBefore(number * 2, 17),
    status: STATUSES[index % STATUSES.length],
    stage: STAGES[index % STAGES.length],
    firstInvoiceNumber: String(1000 + number * 7),
    secondInvoiceNumber: String(5000 + number * 13),
    countryStation: COUNTRY_STATIONS[index % COUNTRY_STATIONS.length],
    countryBusiness: COUNTRY_BUSINESSES[index % COUNTRY_BUSINESSES.length],
    vendorName: vendor,
    vendorLegalName: vendor,
    cuit: `30-7${padNumber(number, 7)}-${number % 10}`,
    taxId: `30-6${padNumber(number, 7)}-${number % 10}`,
    ab: `AB-${padNumber(number, 4)}`,
    documentType: number % 4 === 0 ? 'Nota de Crédito' : 'Factura A',
    invoiceDate: dateBefore(number * 2 + 3),
    applicationSettlement: `APP-${padNumber(number, 3)} / LIQ-${padNumber(number, 5)}`,
    expiryDays: String(30 - (number % 3) * 5),
    invoiceExpiryDate: daysBefore(number * 2 - 30),
    supportTeam: number % 3 === 0,
    preSettlementNumber: 800000 + number,
    creditNote: number % 4 === 0,
    amount,
    tax,
    invoiceNoOfLines: lineCount,
    invoiceSubtotal: amount,
    invoiceSubtotalWithTax: amount + tax,
    totalPrice: amount + tax,
    code: 4000 + number,
    receptionObservation: number % 3 === 0 ? 'Documentación completa' : null,
    highPriority: number % 5 === 0,
    additionalInformation: number % 2 ? 'Viaje con demora en destino' : null,
    inclusionDate: daysBefore(number * 2 - 1),
    csErpApprovalDate: number % 2 ? daysBefore(number * 2 - 2) : null,
    validateDate: daysBefore(number * 2 - 1, 18),
    analysedDate: daysBefore(number * 2 - 1, 12),
    settlementNumber: 900000 + number,
    settlementDate: number % 2 ? daysBefore(number * 2 - 3) : null,
    vipDate: daysBefore(number * 2 - 2, 9),
    changeOwner: 'Reception Team',
    fce: number % 2 === 0,
    commercial: number % 3 === 0,
  };
};

const buildEmail = (appId, invoice) => ({
  id: invoice.id,
  invoiceId: invoice.invoiceId,
  from: `${invoice.vendorName} <facturacion@${invoice.vendorName.split(' ')[0].toLowerCase()}.com.ar>`,
  // Only LATAM emails have To / Cc
  to: appId === 'lfp' ? ['recepcion.facturas@cargill.local'] : null,
  cc: appId === 'lfp' ? ['analista.fletes@cargill.local'] : null,
  subject: `Factura ${invoice.firstInvoiceNumber} - ${invoice.vendorName}`,
  body: `Estimados,\n\nAdjuntamos la factura ${invoice.firstInvoiceNumber} correspondiente a los fletes de ${invoice.countryStation}.\n\nSaludos,\n${invoice.vendorName}`,
  receivedAt: invoice.emailReceptionDate ?? invoice.receptionDate,
});

// Attachments: the first invoice of each app has two files, the second one file, the rest none
const ATTACHMENT_FILES = [
  { fileName: 'freight-invoice.pdf', url: '/mock-files/sample-invoice.pdf' },
  { fileName: 'gp-tool-invoice.pdf', url: '/mock-files/sample-gp-tool-invoice.pdf' },
];

const buildAttachments = (appId, invoices) => {
  const { attachmentPrefix } = APP_KEYS[appId];
  const filesPerInvoice = [ATTACHMENT_FILES, ATTACHMENT_FILES.slice(0, 1)];
  let attachmentNumber = 0;
  return filesPerInvoice.flatMap((files, invoiceIndex) =>
    files.map((file) => {
      attachmentNumber += 1;
      return {
        attachmentId: `${attachmentPrefix}${padNumber(attachmentNumber, 12)}`,
        parentId: invoices[invoiceIndex].id,
        fileName: file.fileName,
        url: file.url,
        contentType: 'application/pdf',
        sizeBytes: 2100,
        description: null,
        createdDate: daysBefore(invoiceIndex * 2 + 2, 8),
        uploadedBy: 'Reception Team',
      };
    })
  );
};

const buildApp = (appId) => {
  const invoices = Array.from({ length: INVOICES_PER_APP }, (_, index) => buildInvoice(appId, index + 1));
  return {
    invoices,
    ccppByInvoiceId: Object.fromEntries(
      invoices.map((invoice) => [
        invoice.id,
        Array.from({ length: invoice.invoiceNoOfLines }, (_, index) => buildCcppLine(invoice, index + 1)),
      ])
    ),
    emailByInvoiceId: Object.fromEntries(invoices.map((invoice) => [invoice.id, buildEmail(appId, invoice)])),
    attachments: buildAttachments(appId, invoices),
  };
};

export const mockApps = { rso: buildApp('rso'), fp: buildApp('fp'), lfp: buildApp('lfp') };

// Download history: two earlier downloads of each app's first file
export const mockDownloads = Object.values(mockApps).flatMap(({ attachments }) => [
  { attachmentId: attachments[0].attachmentId, userId: '2', downloadedAt: daysBefore(3, 10) },
  { attachmentId: attachments[0].attachmentId, userId: '3', downloadedAt: daysBefore(1, 15) },
]);
