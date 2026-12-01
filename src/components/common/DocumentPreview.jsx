import { useContext, useState } from 'react';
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

const ICON_BUTTON_CLASS = 'size-8 shrink-0 gap-0 p-0';

/** "Invoice • 2 Page • 2026-07-08": the document's type, page count and date, the parts that are present. */
const DocumentMeta = ({ document: doc }) => {
  const { t } = useContext(LanguageContext);
  const parts = [doc.type, doc.pageCount && t('pageCount', { count: doc.pageCount }), doc.date].filter(Boolean);

  return (
    <span className="flex flex-wrap items-center gap-x-2 text-muted-foreground">
      {parts.map((part, index) => (
        <span key={part} className="flex items-center gap-2">
          {index > 0 && <span className="size-1 rounded-full bg-disabled" aria-hidden="true" />}
          <Typography variant="bodySmall" as="span">
            {part}
          </Typography>
        </span>
      ))}
    </span>
  );
};

/** File dropdown of the preview: each row shows the file name and its details; the selected row is green with a ✓. */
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
                <DocumentMeta document={doc} />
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
const downloadDocument = ({ url, name }) => {
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
};

/**
 * Document preview panel: header (title, document count, close), a file selector with email / history / download
 * buttons, and the selected document in the browser's PDF viewer (it scrolls inside the viewer).
 * `documents`: [{ id, name, url, type, pageCount, date }] (type / pageCount / date are optional, shown in the
 * file dropdown); `onViewEmail` / `onViewHistory` are called by those buttons.
 */
const DocumentPreview = ({ documents, onClose, onViewEmail, onViewHistory, className }) => {
  const { t } = useContext(LanguageContext);
  const [selectedId, setSelectedId] = useState(documents[0]?.id ?? null);
  const selectedDocument = documents.find((doc) => doc.id === selectedId);
  const documentCountLabel =
    documents.length === 1 ? t('oneDocument') : t('documentCount', { count: documents.length });

  return (
    <section className={cn('flex min-h-0 flex-col gap-3 rounded-[12px] border border-border bg-card p-4', className)}>
      <div className="flex items-center justify-between gap-3">
        <Typography variant="labelField" as="h3" className="text-muted-foreground uppercase">
          {t('documentPreview')}
        </Typography>
        <div className="flex items-center gap-2">
          <Typography variant="labelField" className="text-document-count uppercase">
            {documentCountLabel}
          </Typography>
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
        {documents.length > 0 ? (
          <DocumentSelect documents={documents} selectedId={selectedId} onChange={setSelectedId} />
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
          <Button
            icon={<HistoryIcon />}
            variant="outline"
            color="cancel"
            aria-label={t('viewHistory')}
            title={t('viewHistory')}
            onClick={onViewHistory}
            className={ICON_BUTTON_CLASS}
          />
          <Button
            icon={<DownloadIcon />}
            variant="outline"
            color="cancel"
            aria-label={t('download')}
            title={t('download')}
            onClick={() => downloadDocument(selectedDocument)}
            disabled={!selectedDocument}
            className={ICON_BUTTON_CLASS}
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 rounded-[8px] border border-border bg-muted p-2">
        {selectedDocument ? (
          // PDF viewer options: no toolbar or side panel, page fitted to the frame's width (no blank space around it)
          <iframe
            src={`${selectedDocument.url}#toolbar=0&navpanes=0&view=FitH`}
            title={selectedDocument.name}
            className="size-full rounded-[4px] bg-card"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <Typography className="text-muted-foreground">{t('noFileToPreview')}</Typography>
          </div>
        )}
      </div>
    </section>
  );
};

export default DocumentPreview;
