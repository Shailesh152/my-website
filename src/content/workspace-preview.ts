/** Synthetic figures for the illustrative workspace. None of this is real business data. */
export const workspacePreview = {
  metrics: [
    { value: "₹18.4L", label: "Revenue" },
    { value: "₹11.2L", label: "Expenses" },
    { value: "₹7.2L", label: "Net activity" },
  ],
  trend: [
    { month: "Apr", value: 42 },
    { month: "May", value: 58 },
    { month: "Jun", value: 49 },
    { month: "Jul", value: 68 },
    { month: "Aug", value: 76 },
    { month: "Sep", value: 62 },
  ],
  /** Shares of the sample revenue above: 7.2 / 18.4 and 11.2 / 18.4. */
  revenueSplit: [
    { label: "Net activity", short: "net", percent: 39 },
    { label: "Expenses", short: "expenses", percent: 61 },
  ],
  workflows: [
    { label: "Bank & Ledger Reconciliation", tool: "Zoho Books / Tally", status: "Reconciled" },
    { label: "GST & TDS Working Sheet", tool: "Excel / Sheets", status: "Ready for Review" },
    { label: "Invoice & Payment Reminders", tool: "Automated Flow", status: "Active" },
  ],
  pipeline: [
    { title: "1. Capture", detail: "Bills & Docs" },
    { title: "2. Validate", detail: "Rules & Ledger" },
    { title: "3. Dispatch", detail: "MIS & Alerts" },
  ],
};

const { metrics, workflows } = workspacePreview;

/** Three sample figures plus one count taken from the workflow list. */
export const workspaceKpis = [
  ...metrics.map((metric) => ({ ...metric, note: "Sample figure" })),
  {
    value: String(workflows.filter((row) => row.status === "Ready for Review").length),
    label: "Ready for review",
    note: `Of ${workflows.length} workflows`,
  },
];
