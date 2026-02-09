import { createSlice } from '@reduxjs/toolkit';
import { NotificationState } from '../../models/data/nottificationState';
import { addNotificationDatabase, getNotificationList } from '../actions/notificationActions';
const initialState: NotificationState = {
  notifications: [],
  token: null,
  pending: false,
};

export const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
    addNewNotification: (state, action) => {
      state.notifications.push(action.payload);
    },
    readNotification: (state, action) => {
      const item = state.notifications.find(i => i.id === action.payload);
      if (item) {
        item.show = true;
      }
    },
  },
  extraReducers: builder => {
    builder.addCase(getNotificationList.pending, (state, action) => {
      state.pending = true;
    });
    builder.addCase(getNotificationList.fulfilled, (state, action) => {
      state.notifications = action.payload;
      state.pending = false;
    });
    builder.addCase(getNotificationList.rejected, (state, action) => {
      state.pending = false;
    });
  },
});

export const { readNotification, setToken, addNewNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
