import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";
import permissionService from "../services/permissionService";
import { logout } from "./authSlice";

const getAuthToken = (state) =>
  state.auth?.admin?.token || state.auth?.user?.token || null;

/**
 * Fetch module permissions and role-allowed modules for a given user UUID.
 * @param {string} userUuid
 */
export const fetchAccess = createAsyncThunk(
  "access/fetchAccess",
  async (userUuid, { getState, rejectWithValue }) => {
    try {
      if (!userUuid) {
        return rejectWithValue("User UUID is required.");
      }

      const token = getAuthToken(getState());
      const config = token
        ? {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        : undefined;

      const response = await permissionService.getModuleAccess(userUuid, config);
      return response.data; // contains status, message, data
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || "Failed to fetch access permissions"
      );
    }
  }
);

const accessSlice = createSlice({
  name: "access",
  initialState: {
    list: {},
    roleModules: [],
    loading: false,
    loaded: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccess.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchAccess.fulfilled, (state, action) => {
        state.loading = false;
        state.loaded = true;

        state.list = action.payload?.data?.permissions || {};
        state.roleModules = action.payload?.data?.roleModules || [];
      })

      .addCase(fetchAccess.rejected, (state, action) => {
        state.loading = false;
        state.loaded = true;
        state.error = action.payload || action.error?.message;
        state.list = {};
        state.roleModules = [];
      })

      .addCase(logout, (state) => {
        state.list = {};
        state.roleModules = [];
        state.loading = false;
        state.loaded = false;
        state.error = null;
      });
  },
});

/** Memoized selector returning module permissions keyed by lowercase module name. */
export const selectNormalizedAccess = createSelector(
  [(state) => state.access.list],
  (accessList) => {
    const raw = accessList || {};
    const normalized = {};

    Object.keys(raw).forEach((key) => {
      normalized[key.toLowerCase()] = raw[key];
    });

    return normalized;
  }
);

export default accessSlice.reducer;
