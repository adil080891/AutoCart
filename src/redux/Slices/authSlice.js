import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  user: null,
  loading: false,
  error: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Set loading state
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Set error
    setError: (state, action) => {
      state.error = action.payload;
    },

    // Clear error
    clearError: state => {
      state.error = null;
    },

    // Login success
    loginSuccess: (state, action) => {
      console.log('Login success action payload:', action?.payload);
      state.isAuthenticated = true;
      state.user = action?.payload;
      state.loading = false;
      state.error = null;
    },

    // Signup success
    signupSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.user = action?.payload;
      state.loading = false;
      state.error = null;
    },

    // Logout
    logout: state => {
      state.isAuthenticated = false;
      state.user = null;
      state.loading = false;
      state.error = null;
    },

    // Set user data (for app initialization)
    setUser: (state, action) => {
      state.user = action?.payload;
      state.isAuthenticated = !!action?.payload;
    },

    // Reset auth state
    resetAuthState: state => {
      state.isAuthenticated = false;
      state.user = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  clearError,
  loginSuccess,
  signupSuccess,
  logout,
  setUser,
  resetAuthState,
} = authSlice.actions;

export default authSlice.reducer;
