export const selectUsers = (state) => state.users.list;
export const selectUsersLoading = (state) => state.users.loading;
export const selectUsersError = (state) => state.users.error;
export const selectUserById = (state, userId) => 
  state.users.list.find(user => user.id === userId);

