import { useContext } from 'react';
import Badge from '@/components/common/Badge';
import Typography from '@/components/common/Typography';
import { LanguageContext } from '@/context/LanguageContext';

const TicketInfoCard = ({
  ticketId,
  description,
  status,
  statusVariant = 'cancelled',
}) => {
  const { t } = useContext(LanguageContext);

  return (
    <section className="flex w-full items-start justify-between gap-4 rounded-lg border border-border bg-card p-4">
      <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
        <Typography variant="recordHeading" as="p" className="break-words">
          {ticketId}
        </Typography>
        <Typography variant="ticketDescription" className="break-words">
          {t('description')} - {description}
        </Typography>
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
