import { routes } from "@/app/routes/paths";

export const routeConfig = [
  // Auth
  { path: routes.auth.login, title: "Login" },

  // Admin
  { path: routes.admin.index, title: "Dashboard" },
  { path: routes.admin.organizations, title: "Organizations" },
  { path: routes.admin.callStats, title: "Call Stats" },

  // Organization
  { path: routes.common.wallet, title: "Wallet" },
  { path: routes.org.numberPool, title: "Phone Numbers" },
  { path: routes.org.users, title: "Users" },
  { path: routes.org.callStats, title: "Call Stats" },
  { path: routes.org.developer, title: "Developer" },
  { path: routes.org.get(":slug"), title: "Workspaces" },

  // Workspace - Specific Routes FIRST
  { path: routes.wk.voiceAssistant.create, title: "Create Voice Assistant" },
  { path: routes.wk.voiceAssistant.index, title: "Voice Assistants" },
  {
    path: routes.wk.whatsappAssistant.create,
    title: "Create WhatsApp Assistant",
  },
  {
    path: routes.wk.whatsappAssistant.edit(":id"),
    title: "Edit WhatsApp Assistant",
  },
  { path: routes.wk.whatsappAssistant.index, title: "WhatsApp Assistants" },
  { path: routes.wk.whatsappNumbers.index, title: "WhatsApp Numbers" },
  { path: routes.wk.campaign.create, title: "Create Campaign" },
  { path: routes.wk.campaign.index, title: "Campaigns" },
  { path: routes.wk.callLogs, title: "Call Logs" },
  { path: routes.org.billingReports, title: "Billing Reports" },
  { path: routes.wk.integration, title: "Integrations" },
  { path: routes.wk.calendar, title: "Calendar" },
  { path: routes.wk.knowledgeBase, title: "Knowledge Base" },
  { path: routes.wk.userHistory.index, title: "User History" },
  { path: routes.wk.customApps.index, title: "Custom Apps" },
  { path: routes.wk.playground, title: "Playground" },
  { path: routes.wk.apiTools, title: "API Tools" },

  // Workspace - Dynamic/Generic Routes LAST
  { path: routes.wk.index, title: "Metrics" },

  // Root
  { path: routes.index, title: "Metrics" },
];
