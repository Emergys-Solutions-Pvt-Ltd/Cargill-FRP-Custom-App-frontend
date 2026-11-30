import { useContext } from 'react';
import { useParams } from 'react-router-dom';
import TicketInfoCard from '@/components/common/TicketInfoCard';
import Typography from '@/components/common/Typography';
import { LanguageContext } from '@/context/LanguageContext';
import ticketDetailsIcon from '@/assets/icons/ticket-details.svg';

const RequestDetails = () => {
  const { ticketId = 'DAT-0001798862' } = useParams();
  const { t } = useContext(LanguageContext);
  const status = t('statusCancelled');

  const fields = [
    { label: 'ticketNumber', value: ticketId },
    { label: 'subsidiary', value: 'CARGILL SACI (GRAL. VILLEGAS)' },
    { label: 'farmerName', value: 'PASTUCHO' },
    { label: 'status', value: status },
    { label: 'abClient', value: '42145042' },
    { label: 'date', value: '01/08/2025' },
    { label: 'team', value: t('teamPaymentControl') },
    { label: 'assignedUser', value: '-' },
    { label: 'existingTicket', value: '-' },
    { label: 'certificationObservations', value: '-' },
    { label: 'settlementObservations', value: '-' },
    { label: 'controlObservations', value: '-' },
    { label: 'paymentObservations', value: '1669228' },
    { label: 'buObservations', value: '-' },
    { label: 'paymentControlObservation', value: '-' },
    { label: 'lastAssignedUser', value: '-' },
    { label: 'lastBuUser', value: 'Karen Perez' },
    { label: 'lastCertificationUser', value: '-' },
    { label: 'lastSettlementUser', value: 'Pedro Ivan Morenza' },
    { label: 'lastControlUser', value: '-' },
    { label: 'lastPaymentUser', value: 'Yamila Alarcon' },
    { label: 'lastPaymentControlUser', value: '-' },
    { label: 'approvalSubmittedOn', value: '-' },
    { label: 'approverComments', value: '-' },
    { label: 'showHistory', value: t('viewHistory'), isLink: true },
  ];

  return (
    <main className="flex min-h-screen flex-col gap-5 bg-background p-6">
      <TicketInfoCard
        ticketId={ticketId}
        description={t('sampleTicketDescription')}
        status={status}
      />

      <section
        aria-labelledby="request-details-heading"
        className="min-h-0 flex-1 overflow-y-auto rounded-xl border border-border bg-card p-4"
      >
        <div className="flex items-center gap-3">
          <span className="flex size-[30px] items-center justify-center rounded border border-border bg-icon-surface">
            <img src={ticketDetailsIcon} alt="" aria-hidden="true" />
          </span>
          <Typography
            id="request-details-heading"
            variant="sectionHeading"
            as="h2"
          >
            {t('ticketDetails')}
          </Typography>
        </div>

        <dl className="mt-2 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {fields.map(({ label, value, isLink }) => (
            <div key={label} className="flex min-w-0 flex-col gap-1.5">
              <Typography
                variant="labelField"
                as="dt"
                className="text-muted-foreground"
              >
                {t(label)}
              </Typography>
              <Typography
                variant="bodyCompact"
                as="dd"
                className={
                  isLink
                    ? 'break-words text-link underline'
                    : 'break-words text-metadata'
                }
              >
                {value}
              </Typography>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
};

export default RequestDetails;
