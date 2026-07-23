import { configureStore } from '@reduxjs/toolkit';
import publicPagesReducer from './slices/publicPagesSlice';

export const store = configureStore({
  reducer: {
    publicPages: publicPagesReducer
  }
});
