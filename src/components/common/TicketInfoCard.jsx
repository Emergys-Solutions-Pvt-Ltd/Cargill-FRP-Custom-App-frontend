import { useContext } from 'react';
import Badge from '@/components/common/Badge';
import Typography from '@/components/common/Typography';
import { LanguageContext } from '@/context/LanguageContext';

const TicketInfoCard = ({
  ticketId,
  description,
  status,
  ticketType,
  statusVariant = 'cancelled',
}) => {
  const { t } = useContext(LanguageContext);

  return (
    <section className="flex w-full items-start justify-between gap-4 rounded-lg border border-border bg-card p-4">
      <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
        <Typography variant="recordHeading" as="p" className="break-words">
          {ticketId}
        </Typography>
        <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <Typography variant="ticketDescription" className="break-words">
            {t('description')} - {description}
          </Typography>
          {ticketType && (
            <Typography variant="bodyCompact" className="text-metadata">
              <span className="text-ticket-description">{t('ticketType')}: </span>
              {ticketType}
            </Typography>
          )}
        </div>
      </div>
      <Badge
        variant={statusVariant}
        textVariant="labelControl"
        className="px-3"
      >
        {status}
      </Badge>
    </section>
  );
};

export default TicketInfoCard;
