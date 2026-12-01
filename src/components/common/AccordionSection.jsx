import Accordion from './Accordion';
import DataTable from './DataTable';
import Typography from './Typography';

/**
 * Accordion card whose body is either a field grid or a data table.
 *   type 'grid'   fields [{ label, value, isLink }] (label is already-translated text)
 *   type 'table'  columns, rows, pagination (passed to DataTable)
 */
const AccordionSection = ({ title, icon, type, fields, columns, rows, pagination }) => (
  <Accordion label={title} icon={icon}>
    {type === 'grid' ? (
      <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
        {fields.map(({ label, value, isLink }) => (
          <div key={label} className="flex min-w-0 flex-col gap-1.5">
            <Typography variant="labelField" as="dt" className="text-muted-foreground">
              {label}
            </Typography>
            <Typography
              variant="bodyCompact"
              as="dd"
              className={isLink ? 'break-words text-link underline' : 'break-words text-metadata'}
            >
              {value}
            </Typography>
          </div>
        ))}
      </dl>
    ) : (
      <DataTable columns={columns} rows={rows} pagination={pagination} />
    )}
  </Accordion>
);

export default AccordionSection;
