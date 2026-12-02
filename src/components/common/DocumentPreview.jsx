import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { LanguageContext } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  CheckIcon,
  CloseIcon,
  DescriptionIcon,
  DownloadIcon,
  HistoryIcon,
  KeyboardArrowDownIcon,
  MailIcon,
} from '@/components/icons';
import Typography from './Typography';
import Button from './Button';
import CountBadge from './CountBadge';

const ICON_BUTTON_CLASS = 'size-8 shrink-0 gap-0 p-0';

/** File dropdown of the preview: each row shows the file name and its date; the selected row is green with a ✓. */
const DocumentSelect = ({ documents, selectedId, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedDocument = documents.find((doc) => doc.id === selectedId);

  const selectDocument = (id) => {
    onChange(id);
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="flex h-8 w-64 min-w-0 items-center gap-2 rounded-[6px] border border-input bg-card px-2.5 text-left text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
        >
          <DescriptionIcon className="size-4 shrink-0 text-primary" />
          <Typography variant="body" as="span" className="min-w-0 flex-1 truncate">
            {selectedDocument?.name}
          </Typography>
          <KeyboardArrowDownIcon className="size-4 shrink-0 text-muted-foreground" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="flex w-[360px] flex-col gap-1 rounded-[8px] border border-border bg-muted p-2 shadow-[0_0_12px_0] shadow-foreground/15 ring-0"
      >
        {documents.map((doc) => {
          const isSelected = doc.id === selectedId;
          return (
            <button
              key={doc.id}
              type="button"
              onClick={() => selectDocument(doc.id)}
              className={cn(
                'flex w-full items-start gap-2.5 rounded-[6px] px-2.5 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/25',
                isSelected ? 'bg-accent' : 'hover:bg-secondary'
              )}
            >
              <DescriptionIcon className={cn('mt-0.5 size-5 shrink-0', isSelected ? 'text-primary' : 'text-muted-foreground')} />
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <Typography variant="body" as="span" className={cn('truncate', isSelected ? 'text-primary' : 'text-foreground')}>
                  {doc.name}
                </Typography>
                {doc.date && (
                  <Typography variant="bodySmall" as="span" className="text-muted-foreground">
                    {doc.date}
                  </Typography>
                )}
              </span>
              {isSelected && <CheckIcon className="mt-0.5 size-5 shrink-0 text-primary" />}
            </button>
          );
        })}
      </PopoverContent>
    </Popover>
  );
};

/** Saves a file through a temporary download link. */
const downloadFile = (url, name) => {
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
};

/** Centered message in the document frame (loading, no files, failed). */
const FrameMessage = ({ children }) => (
  <div className="flex size-full items-center justify-center">
    <Typography className="text-muted-foreground">{children}</Typography>
  </div>
);

/**
 * Document preview panel: header (title, document count, close), a file selector with email / history / download
 * buttons, and the selected document in the browser's PDF viewer (it scrolls inside the viewer).
 *   documents       [{ id, name, date, downloadCount, canPreview }] (date is optional, shown in the dropdown;
 *                   downloadCount shows as a bubble on the History button; canPreview false = no preview link is
 *                   asked for and the frame says to download it instead)
 *   isLoading       true while the list of documents loads
 *   getDocumentUrl  (documentId, disposition) => Promise<url>: 'inline' to show it, 'attachment' to download it.
 *                   Asked again for every selection / download (links can expire). Keep it stable (useCallback).
 *   getErrorMessage optional (error) => text for a failed getDocumentUrl; falls back to a generic message
 *   onViewEmail     called by the Email button
 *   renderHistory   (document) => node: what the History button opens (a popover below it) for the selected document
 */
const DocumentPreview = ({
  documents,
  isLoading = false,
  getDocumentUrl,
  getErrorMessage,
  onClose,
  onViewEmail,
  renderHistory,
  className,
}) => {
  const { t } = useContext(LanguageContext);
  const [chosenId, setChosenId] = useState(null);
  // The chosen file, or the first one until the user picks another
  const selectedDocument = documents.find((doc) => doc.id === chosenId) ?? documents[0];
  const selectedId = selectedDocument?.id;
  const canPreviewSelected = selectedDocument?.canPreview !== false;
  // Link of the shown file: { documentId, url, error } once loaded; url null and the error kept if loading it failed
  const [preview, setPreview] = useState({ documentId: null, url: null, error: null });

  // Keyed on the id (not the document object), so updating a document's details doesn't ask for a new link
  useEffect(() => {
    if (!selectedId || !canPreviewSelected) return undefined;
    let isCurrent = true;
    getDocumentUrl(selectedId, 'inline')
      .then((url) => isCurrent && setPreview({ documentId: selectedId, url, error: null }))
      .catch((error) => {
        console.error('Failed to get the document link', error);
        if (isCurrent) setPreview({ documentId: selectedId, url: null, error });
      });
    return () => {
      isCurrent = false;
    };
  }, [selectedId, canPreviewSelected, getDocumentUrl]);

  const downloadSelected = async () => {
    try {
      const url = await getDocumentUrl(selectedDocument.id, 'attachment');
      downloadFile(url, selectedDocument.name);
    } catch (error) {
      console.error('Failed to download the document', error);
      toast.error(getErrorMessage?.(error) || t('fileDownloadFailed'));
    }
  };

  const documentCountLabel =
    documents.length === 1 ? t('oneDocument') : t('documentCount', { count: documents.length });
  const isPreviewReady = selectedDocument && preview.documentId === selectedDocument.id;

  let frameContent;
  if (isLoading) frameContent = <FrameMessage>{t('loadingDocuments')}</FrameMessage>;
  else if (!selectedDocument) frameContent = <FrameMessage>{t('noFileToPreview')}</FrameMessage>;
  else if (!canPreviewSelected) frameContent = <FrameMessage>{t('previewNotAvailable')}</FrameMessage>;
  else if (!isPreviewReady) frameContent = <FrameMessage>{t('loadingDocuments')}</FrameMessage>;
  else if (!preview.url) {
    frameContent = <FrameMessage>{getErrorMessage?.(preview.error) || t('fileLoadFailed')}</FrameMessage>;
  }
  else {
    frameContent = (
      // PDF viewer options: no toolbar or side panel, page fitted to the frame's width (no blank space around it)
      <iframe
        src={`${preview.url}#toolbar=0&navpanes=0&view=FitH`}
        title={selectedDocument.name}
        className="size-full rounded-[4px] bg-card"
      />
    );
  }

  return (
    <section className={cn('flex min-h-0 flex-col gap-3 rounded-[12px] border border-border bg-card p-4', className)}>
      <div className="flex items-center justify-between gap-3">
        <Typography variant="labelField" as="h3" className="text-muted-foreground uppercase">
          {t('documentPreview')}
        </Typography>
        <div className="flex items-center gap-2">
          {!isLoading && (
            <Typography variant="labelField" className="text-document-count uppercase">
              {documentCountLabel}
            </Typography>
          )}
          <Button
            icon={<CloseIcon />}
            variant="outline"
            color="cancel"
            aria-label={t('close')}
            onClick={onClose}
            className={cn(ICON_BUTTON_CLASS, 'border-transparent text-muted-foreground')}
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        {/* No files: no dropdown (the frame below says "No file to preview") */}
        {selectedDocument ? (
          <DocumentSelect documents={documents} selectedId={selectedDocument.id} onChange={setChosenId} />
        ) : (
          <span />
        )}
        <div className="flex items-center gap-2">
          <Button
            icon={<MailIcon />}
            variant="outline"
            color="cancel"
            aria-label={t('viewEmail')}
            title={t('viewEmail')}
            onClick={onViewEmail}
            className={ICON_BUTTON_CLASS}
          />
          {/* History of the selected file (opens below the button), with its download count in a bubble (hidden at 0) */}
          <Popover>
            <span className="relative">
              <PopoverTrigger asChild>
                <Button
                  icon={<HistoryIcon />}
                  variant="outline"
                  color="cancel"
                  aria-label={t('viewHistory')}
                  title={t('viewHistory')}
                  disabled={!selectedDocument}
                  className={ICON_BUTTON_CLASS}
                />
              </PopoverTrigger>
              <span className="pointer-events-none absolute -top-2 -right-2">
                <CountBadge count={selectedDocument?.downloadCount} />
              </span>
            </span>
            <PopoverContent
              align="end"
              className="w-[440px] max-w-[calc(100vw-2rem)] gap-0 overflow-hidden rounded-[12px] border border-border p-0 shadow-[0_0_12px_0] shadow-foreground/15 ring-0"
            >
              {selectedDocument && renderHistory(selectedDocument)}
            </PopoverContent>
          </Popover>
          <Button
            icon={<DownloadIcon />}
            variant="outline"
            color="cancel"
            aria-label={t('download')}
            title={t('download')}
            onClick={downloadSelected}
            disabled={!selectedDocument}
            className={ICON_BUTTON_CLASS}
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 rounded-[8px] border border-border bg-muted p-2">{frameContent}</div>
    </section>
  );
};

export default DocumentPreview;
