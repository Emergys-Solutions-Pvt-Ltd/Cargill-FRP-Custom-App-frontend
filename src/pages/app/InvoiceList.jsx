import { useState, useEffect, useContext } from 'react';
import { useOutletContext } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { useStatuses } from '@/services/statuses';
import { fetchInvoices } from '@/services/invoiceService';
import { useFilters } from '@/hooks/useFilters';
import { DEFAULT_INVOICE_FILTERS } from '@/constants/invoiceFilters';
import { INVOICE_MODULES } from '@/constants/invoiceModules';
import { buildInvoiceColumns } from '@/components/invoices/invoiceColumns';
import InvoiceFilters from '@/components/invoices/InvoiceFilters';
import PageHeader from '@/components/common/PageHeader';
import SearchInput from '@/components/common/SearchInput';
import Button from '@/components/common/Button';
import FilterPanel from '@/components/common/FilterPanel';
import DataTable from '@/components/common/DataTable';
import { FilterAltIcon } from '@/components/icons';

/** Invoices of one module: search, filter panel, server-side paging and local column sorting. Read only. */
const InvoiceList = () => {
  const { appId } = useOutletContext();
  const { t } = useContext(LanguageContext);
  const { statusLabel, statusColor } = useStatuses();
  const invoiceModule = INVOICE_MODULES[appId];

  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  // UI only for now: the applied filters (filters.applied) are not sent to the invoice API yet
  const filters = useFilters(DEFAULT_INVOICE_FILTERS);

  const [invoices, setInvoices] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const result = await fetchInvoices(appId, { search: searchQuery, page, limit });
        setInvoices(result.data);
        setTotalItems(result.totalItems);
        setTotalPages(result.totalPages);
      } catch (error) {
        console.error('Failed to fetch invoices', error);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [appId, searchQuery, page, limit]);

  const columns = buildInvoiceColumns(invoiceModule.columns, { t, appId, statusLabel, statusColor });

  const changeSearch = (event) => {
    setSearchQuery(event.target.value);
    setPage(1);
  };

  const changePageSize = (size) => {
    setLimit(size);
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t(invoiceModule.titleKey)} subtitle={t('invoiceListSubtitle')}>
        <SearchInput value={searchQuery} onChange={changeSearch} placeholder={t('searchPlaceholder')} />
        <Button text={t('filter')} icon={<FilterAltIcon />} variant="outline" color="cancel" onClick={filters.open} />
      </PageHeader>

      <FilterPanel
        open={filters.isOpen}
        onOpenChange={filters.setIsOpen}
        activeCount={filters.activeCount}
        onReset={filters.reset}
        onApply={filters.apply}
        isApplyDisabled={!filters.hasChanges}
      >
        <InvoiceFilters values={filters.draft} onChange={filters.setDraft} />
      </FilterPanel>

      <DataTable
        columns={columns}
        rows={invoices}
        loading={loading}
        loadingMessage={t('loadingInvoices')}
        emptyMessage={t('noInvoicesFound')}
        pagination={{ page, limit, totalItems, totalPages, onPageChange: setPage, onLimitChange: changePageSize }}
      />
    </div>
  );
};

export default InvoiceList;
