import { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { fetchInvoiceCcpp } from '@/services/invoiceService';
import { INVOICE_CCPP_COLUMNS, INVOICE_MODULES } from '@/constants/invoiceConstants';
import { EMPTY_FIELD_VALUE } from '@/utils/invoiceDetailsUtils';
import { formatDateDayFirst } from '@/utils/dateUtils';
import SectionCard from '@/components/common/SectionCard';
import DataTable from '@/components/common/DataTable';
import { TableIcon } from '@/components/icons';

// The CCPP API pages 8 lines by default (Figma "8/page")
const CCPP_PAGE_SIZES = [8, 16, 24];

/**
 * CCPPs tab of an invoice: a card (title per module, e.g. "Grains CCPPs") with the module's CCPP columns, paged by the API.
 * The lines load when the tab opens (`invoiceRecordId` is the invoice's record id) and on every page change.
 * LATAM (lfp) titles the card just "CCPPs".
 */
const InvoiceCcppTab = ({ moduleCode, invoiceRecordId }) => {
  const { t } = useContext(LanguageContext);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(CCPP_PAGE_SIZES[0]);

  const [ccppLines, setCcppLines] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isCurrent = true;
    setLoading(true);
    fetchInvoiceCcpp(moduleCode, invoiceRecordId, { page, pageSize })
      .then(({ ccpp, pagination }) => {
        if (!isCurrent) return;
        setCcppLines(ccpp);
        setTotalItems(pagination.total);
        setTotalPages(pagination.totalPages);
      })
      .catch((error) => console.error('Failed to fetch CCPP lines', error))
      .finally(() => isCurrent && setLoading(false));
    return () => {
      isCurrent = false;
    };
  }, [moduleCode, invoiceRecordId, page, pageSize]);

  const columns = INVOICE_CCPP_COLUMNS.filter((column) => column.modules.includes(moduleCode)).map((column) => ({
    key: column.key,
    header: t(column.labelKey),
    sortable: false,
    // Wider columns than other tables (24px each side) so the many CCPP values are easier to read
    className: 'px-6',
    render: (line) =>
      column.type === 'date'
        ? formatDateDayFirst(line[column.key]) || EMPTY_FIELD_VALUE
        : (line[column.key] ?? EMPTY_FIELD_VALUE),
  }));

  const title = moduleCode === 'lfp' ? t('ccpps') : t('grainsCcpps');

  const changePageSize = (size) => {
    setPageSize(size);
    setPage(1);
  };

  return (
    <SectionCard icon={<TableIcon />} title={t(INVOICE_MODULES[moduleCode].ccppTitleKey)}>
      <DataTable
        columns={columns}
        rows={ccppLines}
        loading={loading}
        headerClassName="bg-muted text-muted-foreground"
        pagination={{
          page,
          limit: pageSize,
          totalItems,
          totalPages,
          sizes: CCPP_PAGE_SIZES,
          onPageChange: setPage,
          onLimitChange: changePageSize,
        }}
      />
    </SectionCard>
  );
};

export default InvoiceCcppTab;
