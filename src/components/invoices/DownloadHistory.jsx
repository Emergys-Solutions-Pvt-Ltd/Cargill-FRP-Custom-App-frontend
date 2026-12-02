import { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { fetchDownloadHistory } from '@/services/attachmentService';
import { formatDateTimeWithMonthName, formatTimeAgo } from '@/utils/dateUtils';
import Typography from '@/components/common/Typography';
import Avatar from '@/components/common/Avatar';
import StatusBadge from '@/components/common/StatusBadge';

// The latest downloads, in one request (the API's largest page); the header shows the full total
const HISTORY_PAGE_SIZE = 100;

/** Download history card of one attachment (`attachmentId`): who downloaded it and when, newest first. */
const DownloadHistory = ({ attachmentId }) => {
  const { t, language } = useContext(LanguageContext);
  const [downloads, setDownloads] = useState([]);
  const [totalDownloads, setTotalDownloads] = useState(0);
  const [loadState, setLoadState] = useState('loading'); // 'loading' | 'loaded' | 'error'

  useEffect(() => {
    let isCurrent = true;
    fetchDownloadHistory(attachmentId, { page: 1, pageSize: HISTORY_PAGE_SIZE })
      .then(({ history, pagination }) => {
        if (!isCurrent) return;
        setDownloads(history);
        setTotalDownloads(pagination.total);
        setLoadState('loaded');
      })
      .catch((error) => {
        console.error('Failed to fetch the download history', error);
        if (isCurrent) setLoadState('error');
      });
    return () => {
      isCurrent = false;
    };
  }, [attachmentId]);

  let message = null;
  if (loadState === 'loading') message = t('loadingDocuments');
  else if (loadState === 'error') message = t('historyLoadFailed');
  else if (downloads.length === 0) message = t('noDownloadsYet');

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
        <Typography variant="sectionHeading" as="h3">
          {t('downloadHistory')}
        </Typography>
        {loadState === 'loaded' && (
          <Typography variant="bodySmall" className="text-muted-foreground">
            {totalDownloads === 1 ? t('oneDownload') : t('downloadCountLabel', { count: totalDownloads })}
          </Typography>
        )}
      </div>

      {message ? (
        <Typography className="px-4 py-6 text-center text-muted-foreground">{message}</Typography>
      ) : (
        <ul className="max-h-80 overflow-y-auto">
          {downloads.map((download) => {
            const isAdmin = download.role === 'sysadmin';
            return (
              <li
                key={`${download.userId}-${download.downloadedAt}`}
                className="flex items-center gap-3 border-b border-border px-4 py-3 last:border-b-0"
              >
                <Avatar name={download.userName} isAdmin={isAdmin} className="size-10" />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <Typography variant="body" as="span" className="truncate text-heading">
                      {download.userName}
                    </Typography>
                    <StatusBadge label={t(isAdmin ? 'roleAdmin' : 'roleUser')} />
                  </div>
                  <Typography variant="bodySmall" as="span" className="text-muted-foreground">
                    {formatDateTimeWithMonthName(download.downloadedAt, language)}
                  </Typography>
                </div>
                <Typography variant="bodySmall" as="span" className="shrink-0 text-muted-foreground italic">
                  {formatTimeAgo(download.downloadedAt, language) || t('justNow')}
                </Typography>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default DownloadHistory;
