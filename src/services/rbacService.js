import { apiClient } from './network.service';

// Admin panel (user management) API: the /rbac endpoints, for sysadmins only.

// Backend role → the role value the Users page and user modal use
const ROLE_FROM_API = { sysadmin: 'Admin', user: 'User' };

/** get-users row → the user shape of the Users page: { id, name, email, mobileNumber, role }. */
const toUser = (apiUser) => ({
  id: apiUser.userId,
  name: apiUser.userName ?? '',
  email: apiUser.email,
  mobileNumber: apiUser.phoneNo ?? '',
  role: ROLE_FROM_API[apiUser.role] ?? apiUser.role,
});

/**
 * One page of users: POST /rbac/get-users { page, pageSize, globalSearch }. globalSearch matches the start of
 * words in name, email, phone and role. Returns { users, pagination: { total, page, pageSize, totalPages, ... } }.
 */
export const fetchUsers = async ({ page, pageSize, globalSearch }) => {
  const response = await apiClient.post('/rbac/get-users', { page, pageSize, globalSearch });
  const { users, pagination } = response.data.data;
  return { users: users.map(toUser), pagination };
};
