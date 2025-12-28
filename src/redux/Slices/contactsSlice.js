import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [],
  loading: false,
  error: null,
  selectedUser: null,
};

export const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    // Set all users
    setUsers: (state, action) => {
      state.users = action.payload;
    },

    // Set loading state
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Set error
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },

    // Clear error
    clearError: state => {
      state.error = null;
    },

    // Set selected user
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },

    // Clear selected user
    clearSelectedUser: state => {
      state.selectedUser = null;
    },

    // Reset contacts state
    resetContactsState: state => {
      state.users = [];
      state.loading = false;
      state.error = null;
      state.selectedUser = null;
    },
  },
});

export const {
  setUsers,
  setLoading,
  setError,
  clearError,
  setSelectedUser,
  clearSelectedUser,
  resetContactsState,
} = contactsSlice.actions;

export default contactsSlice.reducer;
