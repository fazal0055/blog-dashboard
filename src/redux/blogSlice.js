import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import initialBlogs from "../data/blogs";

// createAsyncThunk = an action that does a slow job (like calling a server).
// Ours is fake: it waits 1.5 seconds, then returns the blogs.
// shouldFail = true lets us force an error, so we can test the error message.
export const fetchBlogs = createAsyncThunk(
  "blogs/fetchBlogs",
  async (shouldFail, { rejectWithValue }) => {
    // wait 1.5 seconds (pretending the server is slow)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (shouldFail) {
      // rejectWithValue sends our own error message to the store
      return rejectWithValue("Failed to load blogs. Please try again.");
    }

    return initialBlogs; // this becomes action.payload when it succeeds
  }
);

const initialState = {
  items: [], // starts empty now, because the blogs come from the "server"
  searchText: "",
  category: "All",
  loading: false,
  error: null,
};

const blogSlice = createSlice({
  name: "blogs",
  initialState,
  reducers: {
    addBlog: (state, action) => {
      state.items.push(action.payload);
    },
    deleteBlog: (state, action) => {
      state.items = state.items.filter((blog) => blog.id !== action.payload);
    },
    toggleFeatured: (state, action) => {
      const blog = state.items.find((b) => b.id === action.payload);
      if (blog) {
        blog.featured = !blog.featured;
      }
    },
    setSearchText: (state, action) => {
      state.searchText = action.payload;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
    },
  },

  // extraReducers handles the 3 stages of the async call
  extraReducers: (builder) => {
    builder
      // Stage 1: the call has started
      .addCase(fetchBlogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Stage 2: the call succeeded
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      // Stage 3: the call failed
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { addBlog, deleteBlog, toggleFeatured, setSearchText, setCategory } =
  blogSlice.actions;

export default blogSlice.reducer;