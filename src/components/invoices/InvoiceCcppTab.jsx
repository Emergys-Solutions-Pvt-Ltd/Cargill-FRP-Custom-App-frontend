import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { INVOICE_CCPP_COLUMNS } from '@/constants/invoiceConstants';
import { EMPTY_FIELD_VALUE } from '@/utils/fieldUtils';
import SectionCard from '@/components/common/SectionCard';
import DataTable from '@/components/common/DataTable';
import { TableIcon } from '@/components/icons';

// The CCPP API pages 8 lines by default (Figma "8/page")
const CCPP_PAGE_SIZES = [8, 16, 24];

/** CCPPs tab of an invoice: the "Grains CCPPs" card with the module's CCPP columns, paged. */
const InvoiceCcppTab = ({ moduleCode }) => {
  const { t } = useContext(LanguageContext);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(CCPP_PAGE_SIZES[0]);

  // TODO: UI only for now. Load from POST /{module}/get-ccpp { id, page, pageSize } → { ccpp, pagination }
  const ccppLines = [];
  const totalItems = 0;
  const totalPages = 1;

  const columns = INVOICE_CCPP_COLUMNS.filter((column) => column.modules.includes(moduleCode)).map((column) => ({
    key: column.key,
    header: t(column.labelKey),
    sortable: false,
    render: (line) => line[column.key] ?? EMPTY_FIELD_VALUE,
  }));

  const changePageSize = (size) => {
    setPageSize(size);
    setPage(1);
  };

  return (
    <SectionCard icon={<TableIcon />} title={t('grainsCcpps')}>
      <DataTable
        columns={columns}
        rows={ccppLines}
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
