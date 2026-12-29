import http from "../utils/http";

/** API service for module and sub-module CRUD operations. */
const moduleService = {
    /**
     * List modules or sub-modules with pagination/sorting query parameters.
     * @param {string|number|null} [parentId=null]
     * @param {Object} [params={}]
     * @param {Object} [config={}]
     */
    list: (parentId = null, params = {}, config = {}) => {
        const queryParams = new URLSearchParams({
            ...params,
            ...(parentId ? { parent_id: parentId } : {}),
        });

        return http.get(`modules?${queryParams.toString()}`, config);
    },

    get: (id, config = {}) => {
        return http.get(`modules/${encodeURIComponent(id)}`, config);
    },

    create: (data) => {
        return http.post("modules", data);
    },

    update: (id, data) => {
        return http.put(`modules/${encodeURIComponent(id)}`, data);
    },

    delete: (id) => {
        return http.delete(`modules/${encodeURIComponent(id)}`);
    },

    updateStatus: (id, status) => {
        return http.put(`modules/${encodeURIComponent(id)}/active`, { status });
    },

    /** Fetch flat module list for parent-module dropdown selection. */
    getList: (config = {}) => {
        return http.get("modules/module/getList/", config);
    },

};

export default moduleService;
