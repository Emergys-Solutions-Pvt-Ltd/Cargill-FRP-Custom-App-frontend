import { useState, useEffect, useContext } from 'react';
import { AddIcon, AdminPanelSettingsIcon } from '@/components/icons';
import { fetchUsers, deleteUsers } from '@/services/rbacService';
import { LanguageContext } from '@/context/LanguageContext';
import { AuthContext } from '@/context/AuthContext';
import PageHeader from '@/components/common/PageHeader';
import SectionCard from '@/components/common/SectionCard';
import SearchInput from '@/components/common/SearchInput';
import Button from '@/components/common/Button';
import DataTable from '@/components/common/DataTable';
import Avatar from '@/components/common/Avatar';
import ActionMenu from '@/components/common/ActionMenu';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import showToast from '@/components/common/showToast';
import UserFormModal from '@/components/users/UserFormModal';
import { NO_SORT, toggleSort } from '@/utils/sortUtils';

/** Admin > Access Control: list of platform users with Add / Edit / Delete. */
const Admin = () => {
  const { t } = useContext(LanguageContext);
  const { user: currentUser } = useContext(AuthContext);

  // Server-side search, sorting and paging
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [sort, setSort] = useState(NO_SORT);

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
        const { users: pageUsers, pagination } = await fetchUsers({ page, pageSize: limit, globalSearch: searchQuery, sort });
        setUsers(pageUsers);
        setTotalItems(pagination.total);
        setTotalPages(Math.max(pagination.totalPages, 1));
      } catch (error) {
        showToast(error.response?.data?.message || t('usersLoadFailed'));
      } finally {
        setLoading(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, page, limit, sort, reloadKey, t]);

  const reloadUsers = () => setReloadKey((k) => k + 1);

  const closeUserModal = (isOpen) => {
    if (isOpen) return;
    setIsAddUserOpen(false);
    setEditing(null);
  };

  const handleDelete = async () => {
    await deleteUsers([deleting.id]);
    // Deleting the only row of a later page: go back one page (the page change reloads the list)
    if (users.length === 1 && page > 1) setPage(page - 1);
    else reloadUsers();
    showToast(t('userDeletedSuccess'));
  };

  const changeSearch = (event) => {
    setSearchQuery(event.target.value);
    setPage(1);
  };

  const changePageSize = (size) => {
    setLimit(size);
    setPage(1);
  };

  const changeSort = (columnKey) => {
    setSort((current) => toggleSort(current, columnKey));
    setPage(1);
  };

  // Admins cannot delete themselves; the signed-in admin always remains, so the last admin is never deleted
  const isCurrentUser = (user) => user.id === currentUser?.userId;

  const columns = [
    { key: 'role', header: t('userRole'), render: (user) => t(user.role === 'Admin' ? 'roleAdmin' : 'roleUser') },
    {
      key: 'name',
      header: t('userName'),
      render: (user) => (
        <span className="flex items-center gap-2">
          <Avatar name={user.name} isAdmin={user.role === 'Admin'} />
          {user.name}
        </span>
      ),
    },
    { key: 'email', header: t('userEmail') },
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
              disabled: isCurrentUser(user),
              title: isCurrentUser(user) ? t('cannotDeleteYourself') : undefined,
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
            emptyMessage={t('noUsersFound')}
            sort={sort}
            onSortChange={changeSort}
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
        isOwnAccount={editing !== null && isCurrentUser(editing)}
        onSaved={reloadUsers}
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
