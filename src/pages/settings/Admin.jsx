import { useState, useEffect, useContext } from 'react';
import { toast } from 'react-toastify';
import { AddIcon, AdminPanelSettingsIcon } from '@/components/icons';
import { apiClient } from '@/services/network.service';
import { fetchUsers } from '@/services/rbacService';
import { AuthContext } from '@/context/AuthContext';
import { LanguageContext } from '@/context/LanguageContext';
import PageHeader from '@/components/common/PageHeader';
import SectionCard from '@/components/common/SectionCard';
import SearchInput from '@/components/common/SearchInput';
import Button from '@/components/common/Button';
import DataTable from '@/components/common/DataTable';
import Avatar from '@/components/common/Avatar';
import ActionMenu from '@/components/common/ActionMenu';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import UserFormModal from '@/components/users/UserFormModal';

/** Admin > Access Control: list of platform users with Add / Edit / Delete. */
const Admin = () => {
  const { t } = useContext(LanguageContext);
  const { user: currentUser } = useContext(AuthContext);

  // Server-side search and paging
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [users, setUsers] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  const [editing, setEditing] = useState(null); // user being edited (opens the user modal in Edit mode)
  const [isAddUserOpen, setIsAddUserOpen] = useState(false); // opens the user modal in Add mode
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const { users: pageUsers, pagination } = await fetchUsers({ page, pageSize: limit, globalSearch: searchQuery });
        setUsers(pageUsers);
        setTotalItems(pagination.total);
        setTotalPages(Math.max(pagination.totalPages, 1));
      } catch (error) {
        console.error('Failed to fetch users', error);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery, page, limit, reloadKey]);

  // UI only for now: the edited values replace the user in the list (nothing is sent to the backend yet)
  const handleUserSaved = (updatedUser) => {
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    toast.success(`${updatedUser.name} ${t('updated')}`);
  };

  const closeUserModal = (isOpen) => {
    if (isOpen) return;
    setIsAddUserOpen(false);
    setEditing(null);
  };

  const handleDelete = async () => {
    const response = await apiClient.delete(`/users/${deleting.id}`);
    setReloadKey((k) => k + 1);
    toast.success(response.data.message);
  };

  const changeSearch = (event) => {
    setSearchQuery(event.target.value);
    setPage(1);
  };

  const changePageSize = (size) => {
    setLimit(size);
    setPage(1);
  };

  // The signed-in profile (verify-access) carries the same userId as the get-users rows
  const isSelf = (user) => user.id === currentUser?.userId;

  const columns = [
    { key: 'role', header: t('userRole'), sortable: false, render: (user) => t(user.role === 'Admin' ? 'roleAdmin' : 'roleUser') },
    {
      key: 'name',
      header: t('userName'),
      sortable: false,
      render: (user) => (
        <span className="flex items-center gap-2">
          <Avatar name={user.name} isAdmin={user.role === 'Admin'} />
          {user.name}
        </span>
      ),
    },
    { key: 'email', header: t('userEmail'), sortable: false },
    { key: 'mobileNumber', header: t('mobileNumber'), sortable: false },
    {
      key: 'actions',
      header: t('actions'),
      sortable: false,
      className: 'w-20 text-right',
      render: (user) => (
        <ActionMenu
          items={[
            { label: t('edit'), onClick: () => setEditing(user) },
            {
              label: t('delete'),
              onClick: () => setDeleting(user),
              isDestructive: true,
              disabled: isSelf(user),
              title: isSelf(user) ? t('cannotDeleteSelf') : undefined,
            },
          ]}
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t('settings')} subtitle={t('userManagementControl')} />

      <div className="rounded-[12px] border border-border bg-card p-6">
        <SectionCard
          icon={<AdminPanelSettingsIcon />}
          title={t('accessControl')}
          actions={
            <>
              <SearchInput value={searchQuery} onChange={changeSearch} placeholder={t('search')} className="w-80" />
              <Button
                text={t('addUser')}
                icon={<AddIcon />}
                variant="outline"
                color="success"
                onClick={() => setIsAddUserOpen(true)}
              />
            </>
          }
        >
          <DataTable
            columns={columns}
            rows={users}
            loading={loading}
            loadingMessage={t('loadingUsers')}
            emptyMessage={t('noUsersFound')}
            headerClassName="normal-case bg-muted text-muted-foreground"
            pagination={{ page, limit, totalItems, totalPages, onPageChange: setPage, onLimitChange: changePageSize }}
          />
        </SectionCard>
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
          title={t('deleteUser')}
          message={t('confirmDeleteSelectedUser')}
          confirmLabel={t('delete')}
          onConfirm={handleDelete}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
};

export default Admin;
