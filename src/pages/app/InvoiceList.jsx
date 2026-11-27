import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { Eye, Search } from 'lucide-react';
import { apiClient } from '../../services/network.service';
import { LanguageContext } from '../../context/LanguageContext';
import { useStatuses } from '../../services/statuses';
import { useSortedRows } from '../../hooks/useSortedRows';
import { useFilters } from '../../hooks/useFilters';
import { DEFAULT_INVOICE_FILTERS } from '../../constants/invoiceFilters';
import InvoiceFilters from '../../components/invoices/InvoiceFilters';
import SortableHeader from '../../components/SortableHeader';
import Pager from '../../components/Pager';
import FilterPanel from '../../components/common/FilterPanel';
import Button from '@/components/common/Button';
import { FilterAltIcon } from '@/components/icons';

/** Invoices of one app: search, filter panel, paging (server side) and column sorting (local). Read only. */
const InvoiceList = () => {
  const { appId } = useOutletContext();
  const navigate = useNavigate();
  const { t } = useContext(LanguageContext);
  const { statusLabel, statusBadge } = useStatuses();

  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  // UI only for now: the applied filters (filters.applied) are not sent to the invoice API yet
  const filters = useFilters(DEFAULT_INVOICE_FILTERS);

  const [invoices, setInvoices] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const { sorted: sortedInvoices, sort } = useSortedRows(invoices);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const response = await apiClient.get(`/apps/${appId}/invoices`, {
          params: { search: searchQuery, page, limit }
        });
        setInvoices(response.data.data);
        setTotalItems(response.data.totalItems);
        setTotalPages(response.data.totalPages);
      } catch (error) {
        console.error('Failed to fetch invoices', error);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [appId, searchQuery, page, limit]);

  const openInvoice = (id) => navigate(`/app/${appId}/invoices/${id}`);

  return (
    <div>
      {/* Toolbar: search + filter panel button */}
      <div className="flex-between" style={{ marginBottom: '1.25rem', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: '1', minWidth: '260px' }}>
          <input
            type="text"
            className="input-field"
            placeholder={t('searchInvoicesPlaceholder')}
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
            style={{ paddingLeft: '2.4rem' }}
          />
          <Search size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }} />
        </div>

        <Button
          text={t('filter')}
          icon={<FilterAltIcon />}
          variant="outline"
          color="cancel"
          onClick={filters.open}
        />
      </div>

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
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <SortableHeader column="id" sort={sort}>{t('invoiceId')}</SortableHeader>
              <SortableHeader column="receptionDate" sort={sort}>{t('receptionDate')}</SortableHeader>
              <th>{t('emailReceptionDate')}</th>
              <th>{t('firstInvoice')}</th>
              <th>{t('secondInvoice')}</th>
              <SortableHeader column="countryStation" sort={sort}>{t('countryStation')}</SortableHeader>
              <SortableHeader column="vendorName" sort={sort}>{t('vendorName')}</SortableHeader>
              <SortableHeader column="cuit" sort={sort}>{t('cuit')}</SortableHeader>
              <SortableHeader column="status" sort={sort}>{t('status')}</SortableHeader>
              <th style={{ textAlign: 'right' }}>{t('action')}</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="10" style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-secondary)' }}>
                  {t('loadingInvoices')}
                </td>
              </tr>
            ) : sortedInvoices.map((inv) => (
              <tr key={inv.id}>
                <td>
                  <span className="cell-link" onClick={() => openInvoice(inv.id)}>{inv.id}</span>
                </td>
                <td>{inv.receptionDate || '-'}</td>
                <td>{inv.emailReceptionDate || '-'}</td>
                <td>{inv.invoice1a || '-'}</td>
                <td>{inv.invoice2a || '-'}</td>
                <td>{inv.countryStation || '-'}</td>
                <td>{inv.vendorName || '-'}</td>
                <td>{inv.cuit || '-'}</td>
                <td>
                  <span className={`badge ${statusBadge(inv.status)}`}>{statusLabel(inv.status)}</span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    className="btn btn-outline"
                    style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem' }}
                    onClick={() => openInvoice(inv.id)}
                  >
                    <Eye size={14} /> {t('view')}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && sortedInvoices.length === 0 && (
          <div style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            {t('noInvoicesFound')}
          </div>
        )}
      </div>

      <Pager
        page={page}
        limit={limit}
        totalItems={totalItems}
        totalPages={totalPages}
        loading={loading}
        onPageChange={setPage}
        onLimitChange={(size) => { setLimit(size); setPage(1); }}
      />
    </div>
  );
};

export default InvoiceList;
