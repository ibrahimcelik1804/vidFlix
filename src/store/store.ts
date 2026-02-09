import { configureStore } from '@reduxjs/toolkit';
import movieReducer from '../store/slices/movieSlice';
import notificationReducer from '../store/slices/notificationSlice';

export const store = configureStore({
  reducer: { movies: movieReducer, notification: notificationReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
