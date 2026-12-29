import http from "../utils/http";

const moduleService = {
    /* -------------------------------------------------------------
       LIST MODULES  (with optional parentId)
       ------------------------------------------------------------- */
    list: (parentId = null, params = {}, config = {}) => {
        const queryParams = new URLSearchParams({
            ...params,
            ...(parentId ? { parent_id: parentId } : {}),
        });

        return http.get(`modules?${queryParams.toString()}`, config);
    },

    /* -------------------------------------------------------------
       GET SINGLE MODULE
       ------------------------------------------------------------- */
    get: (id, config = {}) => {
        return http.get(`modules/${encodeURIComponent(id)}`, config);
    },

    /* -------------------------------------------------------------
       CREATE MODULE
       ------------------------------------------------------------- */
    create: (data) => {
        return http.post("modules", data);
    },

    /* -------------------------------------------------------------
       UPDATE MODULE
       ------------------------------------------------------------- */
    update: (id, data) => {
        return http.put(`modules/${encodeURIComponent(id)}`, data);
    },

    /* -------------------------------------------------------------
       DELETE MODULE
       ------------------------------------------------------------- */
    delete: (id) => {
        return http.delete(`modules/${encodeURIComponent(id)}`);
    },

    /* -------------------------------------------------------------
       UPDATE STATUS (activate/inactivate)
       ------------------------------------------------------------- */
    updateStatus: (id, status) => {
        return http.put(`modules/${encodeURIComponent(id)}/active`, { status });
    },

    /* -------------------------------------------------------------
      GET  MODULE LIST
      ------------------------------------------------------------- */
    getList: (config = {}) => {
        return http.get("modules/module/getList/", config);
    },

};

export default moduleService;
