import { useContext, useEffect, useEffectEvent } from 'react';
import { CloseIcon, FilterAltIcon } from '@/components/icons';
import { LanguageContext } from '@/context/LanguageContext';
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useSidebar } from '@/components/ui/sidebar';
import Button from './Button';
import Typography from './Typography';
import CountBadge from './CountBadge';

/**
 * Right-side filter panel. The header (title, active count, close) and footer (Reset / Cancel / Apply)
 * are fixed; each page passes its own filter fields as children. Cancel and X close the panel.
 * While open, the left navigation panel is collapsed; it is restored when the filter panel closes.
 */
const FilterPanel = ({ open, onOpenChange, activeCount = 0, onReset, onApply, isApplyDisabled = false, children }) => {
  const { t } = useContext(LanguageContext);
  const { open: isNavOpen, setOpen: setNavOpen } = useSidebar();

  // Collapses the nav and reports whether it was expanded, so it can be restored on close
  const collapseNav = useEffectEvent(() => {
    setNavOpen(false);
    return isNavOpen;
  });
  const restoreNav = useEffectEvent((wasNavOpen) => {
    if (wasNavOpen) setNavOpen(true);
  });

  // Runs only when the filter panel opens or closes (or the page unmounts while it is open)
  useEffect(() => {
    if (!open) return undefined;
    const wasNavOpen = collapseNav();
    return () => restoreNav(wasNavOpen);
  }, [open]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        aria-describedby={undefined}
        onOpenAutoFocus={(event) => event.preventDefault()}
        className="gap-0 bg-card data-[side=right]:w-auto data-[side=right]:min-w-110 data-[side=right]:max-w-full data-[side=right]:sm:max-w-none"
      >
        <SheetHeader className="flex-row items-center justify-between gap-6 border-b border-border px-4 py-3">
          <SheetTitle className="flex items-center gap-2 text-heading">
            <FilterAltIcon className="size-4" />
            <Typography as="span" variant="sectionHeading">
              {t('filters')}
            </Typography>
            <CountBadge count={activeCount} />
          </SheetTitle>
          <SheetClose asChild>
            <Button
              icon={<CloseIcon />}
              variant="outline"
              color="cancel"
              aria-label={t('close')}
              className="size-8 gap-0 border-transparent p-0 text-muted-foreground"
            />
          </SheetClose>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-4">{children}</div>

        <SheetFooter className="flex-row items-center justify-between gap-6 border-t border-border p-4">
          <Button text={t('reset')} variant="outline" color="success" onClick={onReset} />
          <div className="flex gap-2">
            <SheetClose asChild>
              <Button text={t('cancel')} color="disabled" />
            </SheetClose>
            <Button text={t('applyFilter')} onClick={onApply} disabled={isApplyDisabled} />
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default FilterPanel;
