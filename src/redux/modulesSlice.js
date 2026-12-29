import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import permissionService from "../services/permissionService";
import { logout } from "./authSlice";

const getAuthToken = (state) =>
  state.auth?.admin?.token || state.auth?.user?.token || null;

/**
 * Fetch the authenticated user's authorized sidebar menu hierarchy.
 * Reads token directly from Redux so bootstrap calls remain self-contained.
 */
export const fetchModules = createAsyncThunk(
  "modules/fetchModules",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getAuthToken(getState());
      const config = token
        ? {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        : undefined;

      const res = await permissionService.getSideMenu(config);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || "Failed to fetch side menu"
      );
    }
  }
);

const modulesSlice = createSlice({
  name: "modules",
  initialState: {
    list: [],
    loading: false,
    loaded: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchModules.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchModules.fulfilled, (state, action) => {
        state.loading = false;
        state.loaded = true;
        state.list = action.payload?.data || [];
      })

      .addCase(fetchModules.rejected, (state, action) => {
        state.loading = false;
        state.loaded = true;
        state.error = action.payload || action.error.message;
        state.list = [];
      })

      .addCase(logout, (state) => {
        state.list = [];
        state.loading = false;
        state.loaded = false;
        state.error = null;
      });
  },
});

export default modulesSlice.reducer;
