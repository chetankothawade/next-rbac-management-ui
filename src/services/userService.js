import http from "../utils/http";

/** API service for user management and user lookup endpoints. */
const userService = {
  list: (params = {}, config = {}) => {
    return http.get("users", { params, ...config });
  },

  get: (id, config = {}) => {
    return http.get(`users/${encodeURIComponent(id)}`, config);
  },

  create: (data) => {
    return http.post("users", data);
  },

  update: (id, data) => {
    return http.put(`users/${encodeURIComponent(id)}`, data);
  },

  delete: (id) => {
    return http.delete(`users/${encodeURIComponent(id)}`);
  },

  updateStatus: (id, status) => {
    return http.put(`users/${encodeURIComponent(id)}/active`, { status });
  },

  clientList: () => {
    return http.get(`clients/list`);
  },

  /** Fetch compact user options (`uuid`, `name`) for permission assignment dropdowns. */
  getSelectList: (config = {}) => {
    return http.get("users/getList", config);
  },
};

export default userService;
