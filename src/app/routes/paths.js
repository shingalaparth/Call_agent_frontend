// When adding a new route, also add a corresponding entry in
// src/shared/utils/breadcrumbConfig.js so the breadcrumb title appears correctly.
export const routes = {
  index: "/",
  common: {
    wallet: "/wallet",
  },
  auth: {
    login: "/login",
    signup: "/signup",
  },
  admin: {
    index: "/admin",
    organizations: "/admin/organizations",
    callStats: "/admin/call-stats",
  },
  public: {
    voiceAssistant: (organization, workspace, assistant) =>
      `/o/${organization}/w/${workspace}/a/${assistant}`,
    terms: "/terms-conditions",
    voiceAssistantSandbox: "/voice-assistant/sandbox",
    privacy: "/privacy-policy",
    refund: "/refund-policy",
    cancellation: "/cancellation-policy",
    publicHistory: "/public-history",
    shopifyIntegration: "/shopify/integration",
    shopifyOnboard: "/onboard/shopify",
    showcase: "/showcase",
  },
  org: {
    index: "/organization",
    numberPool: "/organization/number-pool",
    get: (slug) => `/organization/${slug}`,
    users: "/organization/users",
    billingReports: "/organization/billing-reports",
    callStats: "/organization/call-stats",
    developer: "/organization/developer",
  },
  wk: {
    index: "/workspace",
    voiceAssistant: {
      index: "/workspace/voice-assistant",
      details: (assistantId) => `/workspace/voice-assistant/${assistantId}`,
      create: "/workspace/voice-assistant/create-voice-assistant",
    },
    whatsappAssistant: {
      index: "/workspace/whatsapp-assistant",
      create: "/workspace/whatsapp-assistant/create",
      edit: (id) => `/workspace/whatsapp-assistant/edit/${id}`,
      details: (id) => `/workspace/whatsapp-assistant/${id}`,
    },
    whatsappNumbers: {
      index: "/workspace/whatsapp-numbers",
    },
    playground: "/workspace/whatsapp/playground",
    campaign: {
      index: "/workspace/campaign",
      get: (id) => `/workspace/campaign/${id}`,
      create: "/workspace/campaign/create-campaign",
    },
    callLogs: "/workspace/call-logs",
    integration: "/workspace/integration",
    calendar: "/workspace/calendar",
    knowledgeBase: "/workspace/knowledge-base",
    numberPool: "/workspace/number-pool",
    users: "/workspace/users",
    userHistory: {
      index: "/workspace/user-history",
      get: (number) => `/workspace/user-history/${number}`,
    },
    customApps: {
      index: "/workspace/custom-apps",
      get: (appIndex) => `/workspace/custom-apps/${appIndex}`,
    },
    apiTools: "/workspace/api-tools",
  },
};
