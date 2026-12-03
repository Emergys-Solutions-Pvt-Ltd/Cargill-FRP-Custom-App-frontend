import { useContext } from 'react';
import { cn } from '@/lib/utils';
import { LanguageContext } from '@/context/LanguageContext';
import { CloseIcon } from '@/components/icons';
import Typography from './Typography';

/**
 * Row of page tabs with a bottom border. `tabs`: [{ id, label, closable }]; `label` is translated text.
 * The tab whose id equals `activeTabId` is highlighted; clicking a tab calls `onTabChange(id)`,
 * and closable tabs show an × that calls `onTabClose(id)`.
 */
const RequestTabsNav = ({ tabs, activeTabId, onTabChange, onTabClose, className }) => {
  const { t } = useContext(LanguageContext);

  return (
    <nav role="tablist" className={cn('flex overflow-x-auto border-b border-border bg-card', className)}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId;
        return (
          <div
            key={tab.id}
            className={cn(
              'flex shrink-0 items-center gap-1 border-r border-border px-5 py-2 text-foreground',
              isActive ? 'bg-accent' : 'bg-card hover:bg-muted',
            )}
          >
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className="cursor-pointer whitespace-nowrap outline-none focus-visible:underline"
            >
              <Typography variant={isActive ? 'labelTabActive' : 'bodySmall'} as="span">
                {tab.label}
              </Typography>
            </button>
            {tab.closable && (
              <button
                type="button"
                aria-label={t('close')}
                onClick={() => onTabClose(tab.id)}
                className="flex cursor-pointer items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
              >
                <CloseIcon className="size-3" />
              </button>
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default RequestTabsNav;
