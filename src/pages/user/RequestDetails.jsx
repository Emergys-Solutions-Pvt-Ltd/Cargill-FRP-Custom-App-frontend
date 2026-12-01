import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import TicketInfoCard from '@/components/common/TicketInfoCard';
import AccordionSection from '@/components/common/AccordionSection';
import { LanguageContext } from '@/context/LanguageContext';
import { RequestTabsContext } from '@/context/RequestTabsContext';
import ticketDetailsIcon from '@/assets/icons/ticket-details.svg';
import salesOutstandingIcon from '@/assets/icons/authorizations-sales-outstanding.svg';

// Sample data until the page is connected to the ticket API
const salesRows = [
  {
    id: '901428833A',
    salesNumber: '901428833A',
    salesType: 'GRAL VILLEGAS - PRODUCTOR - ARS',
    slipNumber: '6545424',
    product: 'MAIZ DURO',
    peakYear: '2024/2025',
    salesPrice: '219,251',
    tonsPendingToSettle: '90,000',
    availableTons: '21,725,259',
    tonsToBeSettled: '-',
    settlementAction: 'PERMUTAR Y LIQUIDAR',
    paymentAction: 'PAGAR',
    priorityPayment: 'ADELANTO DE PAGO',
  },
  {
    id: '901429959A',
    salesNumber: '901429959A',
    salesType: 'GRAL VILLEGAS - PRODUCTOR - ARS',
    slipNumber: '6545426',
    product: 'MAIZ DURO',
    peakYear: '2024/2025',
    salesPrice: '225,398',
    tonsPendingToSettle: '5,091',
    availableTons: '1,267,670',
    tonsToBeSettled: '-',
    settlementAction: 'PERMUTAR Y LIQUIDAR',
    paymentAction: 'PAGAR',
    priorityPayment: 'ADELANTO DE PAGO',
  },
];

const salesColumnKeys = [
  'salesNumber',
  'salesType',
  'slipNumber',
  'product',
  'peakYear',
  'salesPrice',
  'tonsPendingToSettle',
  'availableTons',
  'tonsToBeSettled',
  'settlementAction',
  'paymentAction',
  'priorityPayment',
];

const RequestDetails = () => {
  const { ticketId = 'DAT-0001798862' } = useParams();
  const { t } = useContext(LanguageContext);
  const { openTicketTab } = useContext(RequestTabsContext);
  const [salesPage, setSalesPage] = useState(1);
  const [salesLimit, setSalesLimit] = useState(10);
  const status = t('statusCancelled');

  useEffect(() => {
    openTicketTab(ticketId);
  }, [ticketId, openTicketTab]);

  const salesColumns = salesColumnKeys.map((key) => ({ key, header: t(key), sortable: false }));
  const renderSalesNumber = (row) => <span className="text-link">{row.salesNumber}</span>;
  salesColumns[0] = { ...salesColumns[0], render: renderSalesNumber };

  const sections = [
    {
      id: 'ticket-details',
      type: 'grid',
      title: t('ticketDetails'),
      icon: <img src={ticketDetailsIcon} alt="" aria-hidden="true" />,
      fields: [
        { label: t('ticketNumber'), value: ticketId },
        { label: t('subsidiary'), value: 'CARGILL SACI (GRAL. VILLEGAS)' },
        { label: t('farmerName'), value: 'PASTUCHO' },
        { label: t('status'), value: status },
        { label: t('abClient'), value: '42145042' },
        { label: t('date'), value: '01/08/2025' },
        { label: t('team'), value: t('teamPaymentControl') },
        { label: t('assignedUser'), value: '-' },
        { label: t('existingTicket'), value: '-' },
        { label: t('certificationObservations'), value: '-' },
        { label: t('settlementObservations'), value: '-' },
        { label: t('controlObservations'), value: '-' },
        { label: t('paymentObservations'), value: '1669228' },
        { label: t('buObservations'), value: '-' },
        { label: t('paymentControlObservation'), value: '-' },
        { label: t('lastAssignedUser'), value: '-' },
        { label: t('lastBuUser'), value: 'Karen Perez' },
        { label: t('lastCertificationUser'), value: '-' },
        { label: t('lastSettlementUser'), value: 'Pedro Ivan Morenza' },
        { label: t('lastControlUser'), value: '-' },
        { label: t('lastPaymentUser'), value: 'Yamila Alarcon' },
        { label: t('lastPaymentControlUser'), value: '-' },
        { label: t('approvalSubmittedOn'), value: '-' },
        { label: t('approverComments'), value: '-' },
        { label: t('showHistory'), value: t('viewHistory'), isLink: true },
      ],
    },
    {
      id: 'authorizations-sales-outstanding',
      type: 'table',
      title: t('authorizationsSalesOutstanding'),
      icon: <img src={salesOutstandingIcon} alt="" aria-hidden="true" />,
      columns: salesColumns,
      rows: salesRows.slice((salesPage - 1) * salesLimit, salesPage * salesLimit),
      pagination: {
        page: salesPage,
        limit: salesLimit,
        totalItems: salesRows.length,
        totalPages: Math.ceil(salesRows.length / salesLimit),
        onPageChange: setSalesPage,
        onLimitChange: (limit) => {
          setSalesLimit(limit);
          setSalesPage(1);
        },
      },
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <TicketInfoCard
        ticketId={ticketId}
        description={t('sampleTicketDescription')}
        ticketType={t('service')}
        status={status}
      />

      {sections.map(({ id, ...section }) => (
        <AccordionSection key={id} {...section} />
      ))}
    </div>
  );
};

export default RequestDetails;
