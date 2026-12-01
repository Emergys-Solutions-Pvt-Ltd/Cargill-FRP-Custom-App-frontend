import { useContext } from 'react';
import { CloseIcon } from '@/components/icons';
import { LanguageContext } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import Typography from './Typography';

/**
 * Horizontal tab bar. Pure UI: the parent owns the tabs and the active tab.
 * tabs: [{ id, label, closable }]; closable tabs show an × that calls onTabClose(id).
 */
const RequestTabsNav = ({ tabs, activeTabId, onTabChange, onTabClose, className }) => {
  const { t } = useContext(LanguageContext);

  return (
    <div role="tablist" className={cn('flex overflow-x-auto border-b border-border bg-card', className)}>
      {tabs.map(({ id, label, closable }) => {
        const isActive = id === activeTabId;
        return (
          <div
            key={id}
            className={cn(
              'flex shrink-0 items-center gap-1 border-r border-border px-5 py-2 text-foreground hover:bg-muted',
              isActive && 'bg-primary/10 hover:bg-primary/10'
            )}
          >
            <button type="button" role="tab" aria-selected={isActive} onClick={() => onTabChange(id)}>
              <Typography variant={isActive ? 'tabLabelActive' : 'tabLabel'}>{label}</Typography>
            </button>
            {closable && (
              <button type="button" aria-label={t('close')} onClick={() => onTabClose(id)}>
                <CloseIcon className="size-3" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default RequestTabsNav;
