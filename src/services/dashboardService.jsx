import http from "../utils/http";

const dashboardService = {
  /**
   * Dashboard summary
   * @param {Object} params
   * @param {string} params.currency - Currency code (INR, USD, etc)
   */
  getSummary(params = {}, config = {}) {
    return http.get("dashboard/summary", {
      params,
      ...config,
    });
  },

  /**
   * Currency list
   */
  currencyList(config = {}) {
    return http.get("currencies/have_invoices", config);
  },

  sendReminder(invoiceUuid) {
    return http.post(`invoices/${encodeURIComponent(invoiceUuid)}/send-reminder-email`);
  },

};

export default dashboardService;
