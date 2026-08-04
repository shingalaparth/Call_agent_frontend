/**
 * CSV Export Configuration Constants
 */

export const CSV_EXPORT_CONFIG = {
  dateFormat: "YYYY-MM-DD",
  encoding: "utf-8",
  mimeType: "text/csv;charset=utf-8;",
};

export const CSV_FILENAME_PREFIXES = {
  CAMPAIGN_CONTACTS: "campaign_contacts",
  CALL_LOGS: "call_logs",
  COMPLETED_CONTACTS: "completed_contacts",
  FAILED_CONTACTS: "failed_contacts",
  SKIP_CONTACTS: "skip_contacts",
  NOT_REACHABLE_CONTACTS: "not_reachable_contacts",
};

export const CSV_ERROR_MESSAGES = {
  NO_DATA: "No data available to export",
  EXPORT_FAILED: "Failed to export CSV file",
  FETCH_FAILED: "Failed to fetch data for export",
};

export const CSV_SUCCESS_MESSAGES = {
  EXPORT_SUCCESS: "CSV exported successfully",
  CONTACTS_EXPORTED: "Campaign contacts CSV exported",
  CALL_LOGS_EXPORTED: "Call logs CSV exported",
  COMPLETED_EXPORTED: "Completed contacts CSV exported",
  FAILED_EXPORTED: "Failed contacts CSV exported",
  SKIP_EXPORTED: "Skip contacts CSV exported",
  NOT_REACHABLE_EXPORTED: "Not reachable contacts CSV exported",
};
