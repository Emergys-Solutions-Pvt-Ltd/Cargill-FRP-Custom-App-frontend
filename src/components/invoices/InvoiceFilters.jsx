import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import FormField from '@/components/common/FormField';
import Select from '@/components/common/Select';

/**
 * Filter fields of the invoice list, shown inside the FilterPanel. `values` / `onChange` hold the draft filters;
 * `statusOptions` are the status values from the API (shown as they come).
 */
const InvoiceFilters = ({ values, onChange, statusOptions }) => {
  const { t } = useContext(LanguageContext);
  const options = statusOptions.map((status) => ({ label: status, value: status }));

  return (
    <div className="flex flex-col gap-4">
      <FormField label={t('status')}>
        <Select
          value={values.status}
          options={options}
          onChange={(status) => onChange({ ...values, status })}
          placeholder={t('all')}
          isMultiSelectAllowed
          className="w-full"
        />
      </FormField>
    </div>
  );
};

export default InvoiceFilters;
