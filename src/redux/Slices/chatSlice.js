import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  messages: [],
  currentChatRoom: null,
  loading: false,
  error: null,
};

export const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    // Set current chat room
    setCurrentChatRoom: (state, action) => {
      state.currentChatRoom = action.payload;
    },

    // Set all messages (for real-time updates)
    setMessages: (state, action) => {
      state.messages = action.payload;
    },

    // Clear messages (when switching chat rooms)
    clearMessages: state => {
      state.messages = [];
    },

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

    // Reset chat state
    resetChatState: state => {
      state.messages = [];
      state.currentChatRoom = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  setCurrentChatRoom,
  setMessages,
  clearMessages,
  setLoading,
  setError,
  clearError,
  resetChatState,
} = chatSlice.actions;

export default chatSlice.reducer;
