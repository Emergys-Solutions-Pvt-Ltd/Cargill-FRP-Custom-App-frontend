import { useState, useEffect, useContext } from 'react';
import { useOutletContext } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { fetchFilterOptions, fetchInvoices } from '@/services/invoiceService';
import { useFilters } from '@/hooks/useFilters';
import { NO_SORT, toggleSort } from '@/utils/sortUtils';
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

/** Invoices of one module: search, status filter, sorting and paging, all done by the API. Read only. */
const InvoiceList = () => {
  const { appId } = useOutletContext();
  const { t } = useContext(LanguageContext);
  const invoiceModule = INVOICE_MODULES[appId];

  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sort, setSort] = useState(NO_SORT);
  const filters = useFilters(DEFAULT_INVOICE_FILTERS);
  const [statusOptions, setStatusOptions] = useState([]);

  const [invoices, setInvoices] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const { invoices: pageOfInvoices, pagination } = await fetchInvoices(appId, {
          page,
          pageSize,
          globalSearch: searchQuery,
          sort: sort.column ? [{ col: sort.column, dir: sort.direction }] : [],
          ...filters.applied,
        });
        setInvoices(pageOfInvoices);
        setTotalItems(pagination.total);
        setTotalPages(pagination.totalPages);
      } catch (error) {
        console.error('Failed to fetch invoices', error);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [appId, searchQuery, page, pageSize, sort, filters.applied]);

  // Status values for the filter dropdown
  useEffect(() => {
    let isCurrent = true;
    fetchFilterOptions(appId, 'status')
      .then((options) => isCurrent && setStatusOptions(options))
      .catch((error) => console.error('Failed to fetch status options', error));
    return () => {
      isCurrent = false;
    };
  }, [appId]);

  const columns = buildInvoiceColumns(invoiceModule.columns, { t, appId });

  // Search, page size, sort and filters all start again from page 1
  const changeSearch = (event) => {
    setSearchQuery(event.target.value);
    setPage(1);
  };

  const changePageSize = (size) => {
    setPageSize(size);
    setPage(1);
  };

  const changeSort = (columnKey) => {
    setSort((current) => toggleSort(current, columnKey));
    setPage(1);
  };

  const applyFilters = () => {
    filters.apply();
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
        onApply={applyFilters}
        isApplyDisabled={!filters.hasChanges}
      >
        <InvoiceFilters values={filters.draft} onChange={filters.setDraft} statusOptions={statusOptions} />
      </FilterPanel>

      <DataTable
        columns={columns}
        rows={invoices}
        loading={loading}
        loadingMessage={t('loadingInvoices')}
        emptyMessage={t('noInvoicesFound')}
        sort={sort}
        onSortChange={changeSort}
        pagination={{ page, limit: pageSize, totalItems, totalPages, onPageChange: setPage, onLimitChange: changePageSize }}
      />
    </div>
  );
};

export default InvoiceList;
