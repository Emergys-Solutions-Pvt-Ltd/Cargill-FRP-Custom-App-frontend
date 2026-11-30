import { useContext, useEffect, useState } from 'react';
import { apiClient } from './network.service';
import { LanguageContext } from '../context/LanguageContext';

// Fallback until /api/lookups answers (and the core codes that have translations)
const DEFAULT_STATUSES = [
  { code: 'Pending', name: 'Pending', color: 'warning' },
  { code: 'Approved', name: 'Approved', color: 'success' },
  { code: 'Processed', name: 'Processed', color: 'info' },
  { code: 'Rejected', name: 'Rejected', color: 'danger' }
];

let cache = null;

/** Invoice statuses from /api/lookups (active, in workflow order), fetched once per page load. */
const loadStatuses = () => {
  if (!cache) {
    cache = apiClient
      .get('/lookups')
      .then((response) => (response.data.statuses?.length ? response.data.statuses : DEFAULT_STATUSES))
      .catch(() => {
        cache = null;
        return DEFAULT_STATUSES;
      });
  }
  return cache;
};

/**
 * Statuses plus how to show one: core statuses keep their translations (statusPending, ...),
 * added ones show their configured name; the pill color comes from the status' color.
 */
export const useStatuses = () => {
  const { t } = useContext(LanguageContext);
  const [statuses, setStatuses] = useState(DEFAULT_STATUSES);

  useEffect(() => {
    let alive = true;
    loadStatuses().then((list) => alive && setStatuses(list));
    return () => {
      alive = false;
    };
  }, []);

  const find = (code) => statuses.find((s) => s.code === code);
  return {
    statuses,
    statusLabel: (code) => t(`status${code}`, find(code)?.name || code),
    statusBadge: (code) => `badge-${find(code)?.color || 'neutral'}`,
    statusColor: (code) => find(code)?.color || 'neutral'
  };
};
