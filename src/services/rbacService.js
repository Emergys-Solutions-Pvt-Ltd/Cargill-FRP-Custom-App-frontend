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

// User modal role → backend roleCode
const ROLE_TO_API = { Admin: 'sysadmin', User: 'user' };

/** POST /rbac/add-user. Returns the backend message. */
export const addUser = async ({ role, name, email, mobileNumber }) => {
  const response = await apiClient.post('/rbac/add-user', {
    roleCode: ROLE_TO_API[role],
    userName: name.trim(),
    email: email.trim(),
    phoneNo: mobileNumber.trim(),
  });
  return response.data.message;
};

/**
 * POST /rbac/edit-user (email is not editable here). The backend refuses an admin changing their own role (422)
 * and demoting the last admin (409); its message is shown. Returns the backend message.
 */
export const updateUser = async ({ id, role, name, mobileNumber }) => {
  const response = await apiClient.post('/rbac/edit-user', {
    userId: id,
    roleCode: ROLE_TO_API[role],
    userName: name.trim(),
    phoneNo: mobileNumber.trim(),
  });
  return response.data.message;
};

/** POST /rbac/delete-users { userIds }. Returns the backend message. */
export const deleteUsers = async (userIds) => {
  const response = await apiClient.post('/rbac/delete-users', { userIds });
  return response.data.message;
};
