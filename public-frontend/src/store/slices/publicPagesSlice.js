import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const fetchNavPages = createAsyncThunk(
  'publicPages/fetchNavPages',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/pages?publishedOnly=true');
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch pages list');
    }
  }
);

export const fetchPageBySlug = createAsyncThunk(
  'publicPages/fetchPageBySlug',
  async (slug, { rejectWithValue }) => {
    try {
      const targetSlug = slug || 'home';
      const response = await api.get(`/pages/slug/${targetSlug}`);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Page not found');
    }
  }
);

const publicPagesSlice = createSlice({
  name: 'publicPages',
  initialState: {
    navPages: [],
    activePage: null,
    isLoadingPage: false,
    pageError: null
  },
  reducers: {
    clearActivePage: (state) => {
      state.activePage = null;
      state.pageError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Nav pages
      .addCase(fetchNavPages.fulfilled, (state, action) => {
        state.navPages = action.payload;
      })
      // Active page
      .addCase(fetchPageBySlug.pending, (state) => {
        state.isLoadingPage = true;
        state.pageError = null;
      })
      .addCase(fetchPageBySlug.fulfilled, (state, action) => {
        state.isLoadingPage = false;
        state.activePage = action.payload;
      })
      .addCase(fetchPageBySlug.rejected, (state, action) => {
        state.isLoadingPage = false;
        state.pageError = action.payload;
        state.activePage = null;
      });
  }
});

export const { clearActivePage } = publicPagesSlice.actions;
export default publicPagesSlice.reducer;
