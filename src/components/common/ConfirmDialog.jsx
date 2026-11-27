import { useContext, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { LanguageContext } from '@/context/LanguageContext';
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { PersonRemoveIcon } from '@/components/icons';
// TODO: swap for the shared Button component once it is available
import { Button } from '@/components/ui/button';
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
          <div className="form-error">
            <AlertCircle size={15} /> {error}
          </div>
        )}

        {/* Placeholder buttons styled after the Figma confirmation */}
        <div className="flex justify-center gap-3">
          <DialogClose asChild>
            <Button variant="outline" className="border-border bg-card px-4 text-foreground" disabled={busy}>
              {t('cancel')}
            </Button>
          </DialogClose>
          <Button
            className="bg-destructive px-4 text-primary-foreground hover:bg-destructive/80"
            onClick={handleConfirm}
            disabled={busy}
          >
            {busy ? t('working', 'Working...') : confirmLabel || t('delete', 'Delete')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmDialog;
