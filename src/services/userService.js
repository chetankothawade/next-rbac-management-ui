import http from "../utils/http";

const userService = {
  /**
   * List users with filters & pagination
   */
  list: (params = {}, config = {}) => {
    return http.get("users", { params, ...config });
  },

  /**
   * Get a single user by ID
   */
  get: (id, config = {}) => {
    return http.get(`users/${encodeURIComponent(id)}`, config);
  },

  /**
   * Create a new user
   */
  create: (data) => {
    return http.post("users", data);
  },

  /**
   * Update an existing user
   */
  update: (id, data) => {
    return http.put(`users/${encodeURIComponent(id)}`, data);
  },

  /**
   * Delete a user
   */
  delete: (id) => {
    return http.delete(`users/${encodeURIComponent(id)}`);
  },

  /**
   * Update only user status
   */
  updateStatus: (id, status) => {
    return http.put(`users/${encodeURIComponent(id)}/active`, { status });
  },

  /**
  * Get a client list
  */
  clientList: () => {
    return http.get(`clients/list`);
  },

  /**
   * Get compact user list for dropdowns
   */
  getSelectList: (config = {}) => {
    return http.get("users/getList", config);
  },
};

export default userService;
