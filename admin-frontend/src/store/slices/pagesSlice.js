import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const fetchPages = createAsyncThunk(
  'pages/fetchPages',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/pages');
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch pages');
    }
  }
);

export const fetchPageById = createAsyncThunk(
  'pages/fetchPageById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/pages/${id}`);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch page details');
    }
  }
);

export const createPage = createAsyncThunk(
  'pages/createPage',
  async (pageData, { rejectWithValue }) => {
    try {
      const response = await api.post('/pages', pageData);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create page');
    }
  }
);

export const updatePage = createAsyncThunk(
  'pages/updatePage',
  async ({ id, pageData }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/pages/${id}`, pageData);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update page');
    }
  }
);

export const deletePage = createAsyncThunk(
  'pages/deletePage',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/pages/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete page');
    }
  }
);

const pagesSlice = createSlice({
  name: 'pages',
  initialState: {
    items: [],
    currentPage: null,
    isLoading: false,
    isSaving: false,
    error: null,
    successMessage: null
  },
  reducers: {
    clearCurrentPage: (state) => {
      state.currentPage = null;
    },
    clearPageMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
    // Local block manipulation prior to saving
    setPageBlocks: (state, action) => {
      if (state.currentPage) {
        state.currentPage.blocks = action.payload;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // fetchPages
      .addCase(fetchPages.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPages.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchPages.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // fetchPageById
      .addCase(fetchPageById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPageById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentPage = action.payload;
      })
      .addCase(fetchPageById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // createPage
      .addCase(createPage.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(createPage.fulfilled, (state, action) => {
        state.isSaving = false;
        state.items.unshift(action.payload);
        state.currentPage = action.payload;
        state.successMessage = 'Page created successfully!';
      })
      .addCase(createPage.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload;
      })

      // updatePage
      .addCase(updatePage.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(updatePage.fulfilled, (state, action) => {
        state.isSaving = false;
        state.currentPage = action.payload;
        const index = state.items.findIndex(p => p._id === action.payload._id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        state.successMessage = 'Page published successfully!';
      })
      .addCase(updatePage.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload;
      })

      // deletePage
      .addCase(deletePage.fulfilled, (state, action) => {
        state.items = state.items.filter(p => p._id !== action.payload);
        if (state.currentPage && state.currentPage._id === action.payload) {
          state.currentPage = null;
        }
        state.successMessage = 'Page deleted.';
      });
  }
});

export const { clearCurrentPage, clearPageMessages, setPageBlocks } = pagesSlice.actions;
export default pagesSlice.reducer;
