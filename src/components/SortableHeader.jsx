import React from 'react';
import { ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react';

/** <th> that sorts by `column` (see useSortedRows) and shows the current direction. */
const SortableHeader = ({ column, sort, children }) => {
  const active = sort.column === column;
  const Icon = !active ? ArrowUpDown : sort.direction === 'asc' ? ChevronUp : ChevronDown;
  return (
    <th className="sortable-header" onClick={() => sort.toggle(column)}>
      {children} <Icon size={13} className="sort-icon" style={active ? undefined : { opacity: 0.4 }} />
    </th>
  );
};

export default SortableHeader;
