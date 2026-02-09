import firestore from '@react-native-firebase/firestore';
import { Collections } from '../../utils/collection';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const addNotificationDatabase = createAsyncThunk(
  'notification/addNotificationDatabase',
  async (values: object, { rejectWithValue }) => {
    try {
      const data = await firestore()
        .collection(Collections.NOTIFICATIONS)
        .add(values);
    } catch (error) {
      return rejectWithValue('Firestore notification add failed');
    }
  },
);

export const getNotificationList = createAsyncThunk(
  'notification/getNotificationList',
  async (userId: string, { rejectWithValue }) => {
 //   console.log(userId);
    try {
      const data = await firestore()
        .collection(Collections.NOTIFICATIONS)
        .where('userId', '==', userId)
        .get();
      const notificationList = data.docs.map(notification => ({
        notificationId: notification.id,
        ...notification.data(),
      }));
      console.log('not.list', notificationList);
      return notificationList;
    } catch (error) {
      return rejectWithValue('Firestore notification add failed');
    }
  },
);
export const updateNotification = createAsyncThunk(
  'notification/updateNotification',
  async (notificationId: string, { rejectWithValue }) => {
    try {
      const data = await firestore()
        .collection(Collections.NOTIFICATIONS)
        .doc(notificationId)
        .update({ show: true });
    } catch (error) {
      console.log('error', error);
      return rejectWithValue('Firestore notification add failed');
    }
  },
);
