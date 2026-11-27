import { useState } from 'react';
import { areFiltersEqual, countActiveFilters } from '../utils/filterUtils';

/**
 * Page-local filter state for a FilterPanel. `draft` is what the user edits in the panel,
 * `applied` is what the page filters by. Opening the panel starts the draft from the applied filters;
 * closing without Apply (Cancel, X, Escape) discards the draft.
 */
export const useFilters = (defaultFilters) => {
  const [applied, setApplied] = useState(defaultFilters);
  const [draft, setDraft] = useState(defaultFilters);
  const [isOpen, setIsOpen] = useState(false);

  const open = () => {
    setDraft(applied);
    setIsOpen(true);
  };

  const apply = () => {
    setApplied(draft);
    setIsOpen(false);
  };

  const reset = () => setDraft(defaultFilters);

  return {
    applied,
    draft,
    setDraft,
    isOpen,
    setIsOpen,
    open,
    apply,
    reset,
    hasChanges: !areFiltersEqual(draft, applied),
    activeCount: countActiveFilters(applied),
  };
};
