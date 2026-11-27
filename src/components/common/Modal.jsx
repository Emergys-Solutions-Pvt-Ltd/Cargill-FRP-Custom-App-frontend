import { useContext } from 'react';
import { CloseIcon } from '@/components/icons';
import { LanguageContext } from '@/context/LanguageContext';
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog';
// TODO: swap for the shared Button component once it is available
import { Button } from '@/components/ui/button';
import Typography from './Typography';

// md = Figma size (fixed 620 x 520px); sm = confirmations; lg = wide read-only content (e.g. email preview)
const SIZE_CLASSES = {
  sm: 'w-105',
  md: 'h-130 w-155',
  lg: 'w-190',
};

/**
 * Centered modal: title + close in the header, `children` in a scrolling body, and a footer with
 * Cancel + confirm button (only when `onConfirm` is given). Closes on X, Cancel or Escape, not on a background click.
 */
const Modal = ({
  open,
  onOpenChange,
  title,
  size = 'md',
  confirmLabel,
  onConfirm,
  isConfirmDisabled = false,
  isDestructive = false,
  children,
}) => {
  const { t } = useContext(LanguageContext);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        onOpenAutoFocus={(event) => event.preventDefault()}
        onInteractOutside={(event) => event.preventDefault()}
        className={`flex max-h-[calc(100svh-2rem)] flex-col gap-0 rounded-lg bg-card p-0 shadow-lg ring-0 sm:max-w-[calc(100%-2rem)] ${SIZE_CLASSES[size]}`}
      >
        <div className="flex items-center justify-between gap-6 border-b border-border px-6 py-4">
          <DialogTitle className="text-heading">
            <Typography as="span" variant="sectionHeading">
              {title}
            </Typography>
          </DialogTitle>
          <DialogClose asChild>
            <Button variant="ghost" size="icon-sm" className="text-muted-foreground" aria-label={t('close')}>
              <CloseIcon />
            </Button>
          </DialogClose>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>

        {/* Placeholder buttons styled after the Figma button family */}
        {onConfirm && (
          <div className="flex justify-end gap-3 border-t border-border px-6 py-4">
            <DialogClose asChild>
              <Button size="lg" className="min-w-24 bg-muted-foreground text-primary-foreground hover:bg-muted-foreground/80">
                {t('cancel')}
              </Button>
            </DialogClose>
            <Button
              size="lg"
              className={`min-w-24 ${isDestructive ? 'bg-destructive text-primary-foreground hover:bg-destructive/80' : ''}`}
              onClick={onConfirm}
              disabled={isConfirmDisabled}
            >
              {confirmLabel ?? t('add')}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
