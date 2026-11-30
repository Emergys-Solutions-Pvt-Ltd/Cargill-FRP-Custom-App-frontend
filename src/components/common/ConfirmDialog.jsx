import { useContext, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { LanguageContext } from '@/context/LanguageContext';
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { PersonRemoveIcon } from '@/components/icons';
import Button from './Button';
import Typography from './Typography';

/**
 * Small centered confirmation for destructive actions (340px): icon in a light-red circle, centered message,
 * Cancel + red confirm button. `title` is for screen readers only. `onConfirm` may be async; an error it throws
 * is shown inside the dialog instead of closing it. Closes on Cancel or a background click, not on Escape.
 */
const ConfirmDialog = ({ title, message, confirmLabel, onConfirm, onClose, icon: Icon = PersonRemoveIcon }) => {
  const { t } = useContext(LanguageContext);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleConfirm = async () => {
    setBusy(true);
    setError('');
    try {
      await onConfirm();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Action failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        onOpenAutoFocus={(event) => event.preventDefault()}
        onEscapeKeyDown={(event) => event.preventDefault()}
        className="flex w-85 flex-col items-center gap-4 rounded-lg bg-card p-6 text-center shadow-lg ring-0 sm:max-w-[calc(100%-2rem)]"
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <div className="flex size-20 items-center justify-center rounded-full bg-remove-user-background text-destructive">
          <Icon className="size-8" />
        </div>
        <Typography className="text-foreground">{message}</Typography>
        {error && (
          <div className="flex items-center gap-2 rounded-sm bg-remove-user-background px-3 py-2 text-destructive">
            <AlertCircle size={15} />
            <Typography variant="bodySmall" as="span">
              {error}
            </Typography>
          </div>
        )}

        <div className="flex justify-center gap-3">
          <DialogClose asChild>
            <Button text={t('cancel')} variant="outline" color="cancel" disabled={busy} />
          </DialogClose>
          <Button
            text={busy ? t('working', 'Working...') : confirmLabel || t('delete', 'Delete')}
            color="delete"
            onClick={handleConfirm}
            disabled={busy}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmDialog;
