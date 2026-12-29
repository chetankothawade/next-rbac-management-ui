import http from "../utils/http";

/** API service for client dashboard KPI summaries, currencies, and invoice reminders. */
const dashboardService = {
  /**
   * Fetch dashboard KPI summary filtered by currency.
   * @param {Object} [params={}]
   * @param {string} [params.currency] - ISO currency code (e.g., `"INR"`, `"USD"`).
   * @param {Object} [config={}]
   */
  getSummary(params = {}, config = {}) {
    return http.get("dashboard/summary", {
      params,
      ...config,
    });
  },

  /** Fetch currencies available for invoices. */
  currencyList(config = {}) {
    return http.get("currencies/have_invoices", config);
  },

  /** Trigger a payment reminder email for a specific invoice UUID. */
  sendReminder(invoiceUuid) {
    return http.post(`invoices/${encodeURIComponent(invoiceUuid)}/send-reminder-email`);
  },
};

export default dashboardService;
