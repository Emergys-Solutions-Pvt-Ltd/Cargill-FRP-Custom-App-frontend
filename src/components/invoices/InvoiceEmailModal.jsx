import { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { fetchInvoiceEmail } from '@/services/invoiceService';
import { formatDateTimeDayFirst } from '@/utils/dateUtils';
import { parseEmailSender } from '@/utils/invoiceDetailsUtils';
import Modal from '@/components/common/Modal';
import Avatar from '@/components/common/Avatar';
import Typography from '@/components/common/Typography';

/** One "To:" / "Cc:" line; with no addresses the line stays as empty space. */
const RecipientLine = ({ label, addresses }) => (
  <Typography variant="supporting" className="min-h-4 break-words text-muted-foreground">
    {addresses?.length > 0 && `${label} ${addresses.join(', ')}`}
  </Typography>
);

/**
 * "Received Email" popup: the email the invoice arrived with (subject, sender, recipients, date and body),
 * loaded when it opens. Missing values (and the whole email while loading or after a failed load) leave their
 * place empty, so the layout stays the same. The body is shown as plain text.
 */
const InvoiceEmailModal = ({ open, onOpenChange, moduleCode, invoiceRecordId }) => {
  const { t } = useContext(LanguageContext);
  const [email, setEmail] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    let isCurrent = true;
    setEmail(null);
    fetchInvoiceEmail(moduleCode, invoiceRecordId)
      .then((invoiceEmail) => isCurrent && setEmail(invoiceEmail))
      .catch((error) => console.error('Failed to fetch the invoice email', error));
    return () => {
      isCurrent = false;
    };
  }, [open, moduleCode, invoiceRecordId]);

  const sender = parseEmailSender(email?.from ?? '');

  return (
    <Modal open={open} onOpenChange={onOpenChange} title={t('receivedEmail')} size="lg">
      <div className="flex flex-col gap-4">
        <Typography variant="sectionHeading" as="h3" className="min-h-6 break-words">
          {email?.subject}
        </Typography>

        <div className="flex items-start gap-3 border-b border-border pb-4">
          <Avatar name={sender.name || sender.address} className="size-10 bg-link text-primary-foreground" />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex min-h-5 flex-wrap items-baseline gap-x-2">
              {sender.name && <Typography variant="userName">{sender.name}</Typography>}
              {sender.address && (
                <Typography variant="body" as="span" className="break-all text-muted-foreground">
                  {sender.name ? `<${sender.address}>` : sender.address}
                </Typography>
              )}
            </div>
            <RecipientLine label={t('emailTo')} addresses={email?.to} />
            <RecipientLine label={t('emailCc')} addresses={email?.cc} />
          </div>
          <Typography variant="body" as="span" className="shrink-0 text-muted-foreground">
            {formatDateTimeDayFirst(email?.receivedAt)}
          </Typography>
        </div>

        <Typography className="max-h-80 min-h-40 overflow-y-auto whitespace-pre-line break-words text-foreground">
          {email?.body}
        </Typography>
      </div>
    </Modal>
  );
};

export default InvoiceEmailModal;
