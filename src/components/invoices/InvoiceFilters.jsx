import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { INVOICE_STATUS_OPTIONS } from '@/constants/invoiceFilters';
import FormField from '@/components/common/FormField';
import Select from '@/components/common/Select';

/** Filter fields of the invoice list, shown inside the FilterPanel. `values` / `onChange` hold the draft filters. */
const InvoiceFilters = ({ values, onChange }) => {
  const { t } = useContext(LanguageContext);
  const statusOptions = INVOICE_STATUS_OPTIONS.map(({ labelKey, value }) => ({ label: t(labelKey), value }));

  return (
    <div className="flex flex-col gap-4">
      <FormField label={t('status')}>
        <Select
          value={values.status}
          options={statusOptions}
          onChange={(status) => onChange({ ...values, status })}
          placeholder={t('all')}
          className="w-full"
        />
      </FormField>
    </div>
  );
};

export default InvoiceFilters;
