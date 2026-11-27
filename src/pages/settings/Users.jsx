import React, { useState, useEffect, useContext } from 'react';
import { Search, Pencil, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import { AddIcon } from '@/components/icons';
import Button from '@/components/common/Button';
import { apiClient } from '../../services/network.service';
import { AuthContext } from '../../context/AuthContext';
import { LanguageContext } from '../../context/LanguageContext';
import { useSortedRows } from '../../hooks/useSortedRows';
import { APPS } from '../../utils/appHelper';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import UserFormModal from '../../components/users/UserFormModal';
import Pager from '../../components/Pager';
import SortableHeader from '../../components/SortableHeader';

/** Admin > Users: list of platform users with Create / Edit / Delete and Suspend / Activate. */
const Users = () => {
  const { t } = useContext(LanguageContext);
  const { user: currentUser } = useContext(AuthContext);

  // Server-side search / filters / paging
  const [searchQuery, setSearchQuery] = useState('');
  const [filterApp, setFilterApp] = useState('ALL');
  const [filterRole, setFilterRole] = useState('ALL');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [users, setUsers] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  const { sorted: sortedUsers, sort } = useSortedRows(users);

  const [toast, setToast] = useState(null); // { message, isError }
  const [editing, setEditing] = useState(null); // user being edited (opens the user modal in Edit mode)
  const [isAddUserOpen, setIsAddUserOpen] = useState(false); // opens the user modal in Add mode
  const [deleting, setDeleting] = useState(null);
  const [togglingUserId, setTogglingUserId] = useState(null);

  const showToast = (message, isError = false) => {
    setToast({ message, isError });
    setTimeout(() => setToast(null), isError ? 5000 : 3000);
  };

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const response = await apiClient.get('/users', {
          params: { search: searchQuery, appFilter: filterApp, roleFilter: filterRole, page, limit }
        });
        setUsers(response.data.data || []);
        setTotalItems(response.data.totalItems || 0);
        setTotalPages(response.data.totalPages || 1);
      } catch (error) {
        console.error('Failed to fetch users', error);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery, filterApp, filterRole, page, limit, reloadKey]);

  const handleToggleUserStatus = async (user) => {
    const newStatus = user.status === 'Active' ? 'Suspended' : 'Active';
    setTogglingUserId(user.id);
    try {
      const response = await apiClient.patch(`/users/${user.id}/status`, { status: newStatus });
      setUsers((prev) => prev.map((u) => (u.id === user.id ? response.data.data : u)));
      showToast(response.data.message);
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to update user status', true);
    } finally {
      setTogglingUserId(null);
    }
  };

  // UI only for now: the edited values replace the user in the list (nothing is sent to the backend yet)
  const handleUserSaved = (updatedUser) => {
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    showToast(`${updatedUser.name} ${t('updated', 'updated')}`);
  };

  const closeUserModal = (isOpen) => {
    if (isOpen) return;
    setIsAddUserOpen(false);
    setEditing(null);
  };

  const handleDelete = async () => {
    const response = await apiClient.delete(`/users/${deleting.id}`);
    setReloadKey((k) => k + 1);
    showToast(response.data.message);
  };

  const isSelf = (u) => u.id === currentUser?.id;

  return (
    <div>
      <div className="flex-between page-header" style={{ gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <h1 className="page-title">{t('usersMenu', 'Users')}</h1>
          <p className="page-subtitle">{t('usersSubtitle', 'Create, edit and delete platform users and choose which apps they can open.')}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {toast && (
            <span className={`badge ${toast.isError ? 'badge-danger' : 'badge-success'}`} style={{ gap: '0.35rem' }}>
              {toast.isError ? <AlertCircle size={13} /> : <CheckCircle size={13} />} {toast.message}
            </span>
          )}
          <Button
            text={t('addUser')}
            icon={<AddIcon />}
            variant="outline"
            color="success"
            onClick={() => setIsAddUserOpen(true)}
          />
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '1.25rem' }}>
        <div className="flex-between" style={{ marginBottom: '1rem', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 240, maxWidth: 360 }}>
            <input
              type="text"
              className="input-field"
              placeholder={t('searchUserPlaceholder')}
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
              style={{ paddingLeft: '2.1rem' }}
            />
            <Search size={15} color="var(--text-secondary)" style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <select className="input-field" value={filterApp} onChange={(e) => { setFilterApp(e.target.value); setPage(1); }} style={{ width: 230 }} aria-label="App filter">
              <option value="ALL">{t('allApps')} ({APPS.length})</option>
              {APPS.map((app) => (
                <option key={app.id} value={app.id}>{t(app.nameKey, app.name)}</option>
              ))}
            </select>
            <select className="input-field" value={filterRole} onChange={(e) => { setFilterRole(e.target.value); setPage(1); }} style={{ width: 150 }} aria-label="Role filter">
              <option value="ALL">{t('allRoles')}</option>
              <option value="Admin">Admin</option>
              <option value="User">User</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <SortableHeader column="name" sort={sort}>{t('userName', 'Name')}</SortableHeader>
                <SortableHeader column="email" sort={sort}>{t('userEmail', 'Email')}</SortableHeader>
                <SortableHeader column="role" sort={sort}>{t('globalRole')}</SortableHeader>
                <th>{t('accessibleApps')}</th>
                <SortableHeader column="status" sort={sort}>{t('status')}</SortableHeader>
                <th style={{ textAlign: 'right' }}>{t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>{t('loadingUsers')}</td></tr>
              ) : sortedUsers.map((u) => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 500 }}>{u.name}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{u.email}</td>
                  <td><span className={`badge ${u.role === 'Admin' ? 'badge-success' : 'badge-info'}`}>{u.role}</span></td>
                  <td style={{ maxWidth: 'none' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                      {(u.assignedApps || []).map((appId) => {
                        const app = APPS.find((a) => a.id === appId);
                        return <span key={appId} className="badge badge-neutral">{app ? t(app.nameKey, app.name) : appId}</span>;
                      })}
                      {(!u.assignedApps || u.assignedApps.length === 0) && (
                        <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>{t('noAppsAssigned')}</span>
                      )}
                    </div>
                  </td>
                  <td><span className={`badge ${u.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>{u.status}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '0.35rem', alignItems: 'center' }}>
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem', color: u.status === 'Active' ? 'var(--danger-color)' : 'var(--success-color)' }}
                        onClick={() => handleToggleUserStatus(u)}
                        disabled={togglingUserId === u.id || isSelf(u)}
                      >
                        {u.status === 'Active' ? t('suspend') : t('activate')}
                      </button>
                      <button type="button" className="row-action" title={t('edit', 'Edit')} aria-label={`Edit ${u.name}`} onClick={() => setEditing(u)}>
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        className="row-action danger"
                        title={isSelf(u) ? t('cannotDeleteSelf', 'You cannot delete your own account') : t('delete', 'Delete')}
                        aria-label={`Delete ${u.name}`}
                        onClick={() => setDeleting(u)}
                        disabled={isSelf(u)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && sortedUsers.length === 0 && (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>{t('noUsersFound')}</div>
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

      <UserFormModal
        key={editing?.id ?? 'new'}
        open={isAddUserOpen || editing !== null}
        onOpenChange={closeUserModal}
        user={editing}
        onSave={handleUserSaved}
      />

      {deleting && (
        <ConfirmDialog
          title={t('deleteUser', 'Delete user')}
          message={t('confirmDeleteSelectedUser')}
          confirmLabel={t('delete', 'Delete')}
          onConfirm={handleDelete}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
};

export default Users;
