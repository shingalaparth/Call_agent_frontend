import AdminProtectedRoutes from "@/app/routes/AdminProtectedRoutes";
import ProtectedRoutes from "@/app/routes/ProtectedRoutes";
import PublicRoutes from "@/app/routes/PublicRoutes";
import { routes } from "@/app/routes/paths";
import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";

const PageNotFound = lazy(() => import("@/pages/404"));
const LoginPage = lazy(() => import("@/features/auth/pages/LoginPage"));
const SignupPage = lazy(() => import("@/features/auth/pages/SignupPage"));
const VoiceAssistantViewPage = lazy(() =>
  import("@/features/voiceAssistant/pages/VoiceAssistantViewPage"),
);
const VoiceAssistantListPage = lazy(() =>
  import("@/features/voiceAssistant/pages/VoiceAssistantListPage"),
);
const VoiceAssistantDetailsPage = lazy(() =>
  import("@/features/voiceAssistant/pages/VoiceAssistantDetailsPage"),
);
const CreateVoiceAssistantPage = lazy(() =>
  import("@/features/voiceAssistant/pages/CreateVoiceAssistantPage"),
);
const VoiceAssistantSandboxPage = lazy(() =>
  import("@/features/voiceAssistant/pages/VoiceAssistantSandboxPage"),
);
const CalendarPage = lazy(() =>
  import("@/features/calendar/pages/CalendarPage"),
);
const CallLogsPage = lazy(() =>
  import("@/features/callLogs/pages/CallLogsPage"),
);
const BillingReportsPage = lazy(() =>
  import("@/features/organization/pages/organization/BillingReports"),
);
const DeveloperPage = lazy(() =>
  import("@/features/organization/pages/organization/Developer"),
);
const CampaignListPage = lazy(() =>
  import("@/features/campaign/pages/CampaignListPage"),
);
const CampaignCreatePage = lazy(() =>
  import("@/features/campaign/pages/CampaignCreatePage"),
);
const CampaignRunPage = lazy(() =>
  import("@/features/campaign/pages/CampaignRunPage"),
);
const IntegrationsPage = lazy(() =>
  import("@/features/integrations/pages/IntegrationsPage"),
);
const MetricsPage = lazy(() => import("@/features/metrics/pages/MetricsPage"));
const OrganizationPage = lazy(() =>
  import("@/features/organization/pages/organization"),
);
const OrganizationWalletPage = lazy(() =>
  import("@/features/organization/pages/organization/Wallet"),
);

const PrivacyPolicyPage = lazy(() => import("@/pages/privacy-policy"));
const RefundPolicyPage = lazy(() => import("@/pages/refundPolicy"));
const TermsConditionsPage = lazy(() => import("@/pages/termsConditions"));
const PublicHistoryPage = lazy(() =>
  import("@/features/campaign/pages/PublicHistoryPage"),
);
const CancellationPolicyPage = lazy(() => import("@/pages/cancellationPolicy"));
const WorkspacePage = lazy(() =>
  import("@/features/workspace/pages/workspace"),
);
const OrganizationUsersPage = lazy(() =>
  import("@/features/organization/pages/organization/Users"),
);

const KnowledgeBasePage = lazy(() =>
  import("@/features/knowledgeBase/pages/KnowledgeBasePage"),
);
const UserHistoryListPage = lazy(() => import("@/features/userHistory/pages"));
const UserHistoryDetailPage = lazy(() =>
  import("@/features/userHistory/pages/UserHistory"),
);
const CustomAppsGridPage = lazy(() =>
  import("@/features/customApps/pages/CustomAppsGridPage"),
);
const CustomAppIframePage = lazy(() =>
  import("@/features/customApps/pages/CustomAppIframePage"),
);
const ShopifyIntegrationPage = lazy(() =>
  import("@/features/shopify/pages/ShopifyIntegrationPage"),
);
const ShowcasePage = lazy(() =>
  import("@/features/showcase/pages/ShowcasePage"),
);
const AdminDashboardPage = lazy(() =>
  import("@/features/admin/pages/AdminDashboardPage"),
);
const CallStatsPage = lazy(() =>
  import("@/features/admin/pages/CallStatsPage"),
);
const OrgCallStatsPage = lazy(() =>
  import("@/features/organization/pages/organization/CallStats"),
);
const ShopifyOnboardingPage = lazy(() =>
  import("@/features/onboarding/pages/ShopifyOnboardingPage"),
);
const NumberPoolPage = lazy(() =>
  import("@/features/numberPool/pages/NumberPoolPage"),
);
const WhatsAppAssistantListPage = lazy(() =>
  import("@/features/whatsappAssistant/pages/WhatsAppAssistantListPage"),
);
const WhatsAppNumbersPage = lazy(() =>
  import("@/features/whatsappNumbers/pages/WhatsAppNumbersPage"),
);
const WhatsAppAssistantCreatePage = lazy(() =>
  import("@/features/whatsappAssistant/pages/WhatsAppAssistantCreatePage"),
);
const WhatsAppAssistantViewPage = lazy(() =>
  import("@/features/whatsappAssistant/pages/WhatsAppAssistantViewPage"),
);
const WhatsAppPlaygroundPage = lazy(() =>
  import("@/features/whatsappPlayground/pages/WhatsAppPlaygroundPage"),
);
const ApiToolsPage = lazy(() =>
  import("@/features/apiTools/pages/ApiToolsPage"),
);

const suspense = (Component) => (
  <Suspense
    fallback={
      <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
        Loading...
      </div>
    }
  >
    <Component />
  </Suspense>
);

const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: routes.auth.login,
      element: <PublicRoutes>{suspense(LoginPage)}</PublicRoutes>,
    },
    {
      path: routes.auth.signup,
      element: suspense(SignupPage),
    },
    { path: routes.public.privacy, element: suspense(PrivacyPolicyPage) },
    { path: routes.public.refund, element: suspense(RefundPolicyPage) },
    { path: routes.public.terms, element: suspense(TermsConditionsPage) },
    {
      path: routes.public.publicHistory,
      element: suspense(PublicHistoryPage),
    },
    {
      path: routes.public.shopifyIntegration,
      element: suspense(ShopifyIntegrationPage),
    },
    {
      path: routes.public.cancellation,
      element: suspense(CancellationPolicyPage),
    },
    {
      path: routes.public.voiceAssistant(
        ":organization",
        ":workspace",
        ":assistant",
      ),
      element: suspense(VoiceAssistantViewPage),
    },
    {
      path: routes.public.voiceAssistantSandbox,
      element: suspense(VoiceAssistantSandboxPage),
    },
    {
      path: routes.public.showcase,
      element: suspense(ShowcasePage),
    },
    {
      path: routes.public.shopifyOnboard,
      element: suspense(ShopifyOnboardingPage),
    },
    {
      path: routes.index,
      element: <ProtectedRoutes />,
      children: [
        {
          index: true,
          element: <Navigate to={routes.auth.login} replace />,
        },
        {
          path: routes.org.index,
          children: [
            {
              path: routes.org.numberPool.replace(`${routes.org.index}/`, ""),
              element: suspense(NumberPoolPage),
            },
            {
              path: routes.org.users.replace(`${routes.org.index}/`, ""),
              element: suspense(OrganizationUsersPage),
            },
            {
              path: routes.org.billingReports.replace(
                `${routes.org.index}/`,
                "",
              ),
              element: suspense(BillingReportsPage),
            },
            {
              path: routes.org.developer.replace(`${routes.org.index}/`, ""),
              element: suspense(DeveloperPage),
            },
            {
              path: routes.org.callStats.replace(`${routes.org.index}/`, ""),
              element: suspense(OrgCallStatsPage),
            },

            { path: ":slug", element: suspense(WorkspacePage) },
          ],
        },
        {
          path: routes.wk.index,
          children: [
            { index: true, element: suspense(MetricsPage) },
            {
              path: routes.wk.numberPool.replace(`${routes.wk.index}/`, ""),
              element: suspense(NumberPoolPage),
            },
            {
              path: routes.wk.users.replace(`${routes.wk.index}/`, ""),
              element: suspense(OrganizationUsersPage),
            },
            {
              path: routes.wk.voiceAssistant.index.replace(
                `${routes.wk.index}/`,
                "",
              ),
              element: suspense(VoiceAssistantListPage),
            },
            {
              path: routes.wk.voiceAssistant.create.replace(
                `${routes.wk.index}/`,
                "",
              ),
              element: suspense(CreateVoiceAssistantPage),
            },
            {
              path: routes.wk.voiceAssistant
                .details(":assistantId")
                .replace(`${routes.wk.index}/`, ""),
              element: suspense(VoiceAssistantDetailsPage),
            },
            {
              path: routes.wk.campaign.index.replace(`${routes.wk.index}/`, ""),
              element: suspense(CampaignListPage),
            },
            {
              path: routes.wk.callLogs.replace(`${routes.wk.index}/`, ""),
              element: suspense(CallLogsPage),
            },
            {
              path: routes.wk.campaign
                .get(":campaignId")
                .replace(`${routes.wk.index}/`, ""),
              element: suspense(CampaignRunPage),
            },
            {
              path: routes.wk.campaign.create.replace(
                `${routes.wk.index}/`,
                "",
              ),
              element: suspense(CampaignCreatePage),
            },
            {
              path: routes.wk.integration.replace(`${routes.wk.index}/`, ""),
              element: suspense(IntegrationsPage),
            },
            {
              path: routes.wk.calendar.replace(`${routes.wk.index}/`, ""),
              element: suspense(CalendarPage),
            },
            {
              path: routes.wk.knowledgeBase.replace(`${routes.wk.index}/`, ""),
              element: suspense(KnowledgeBasePage),
            },
            {
              path: routes.wk.customApps.index.replace(
                `${routes.wk.index}/`,
                "",
              ),
              element: suspense(CustomAppsGridPage),
            },
            {
              path: routes.wk.customApps
                .get(":appIndex")
                .replace(`${routes.wk.index}/`, ""),
              element: suspense(CustomAppIframePage),
            },
            {
              path: routes.wk.userHistory.index.replace(
                `${routes.wk.index}/`,
                "",
              ),
              element: suspense(UserHistoryListPage),
            },
            {
              path: `${routes.wk.userHistory.index.replace(
                `${routes.wk.index}/`,
                "",
              )}/:number`,
              element: suspense(UserHistoryDetailPage),
            },
            {
              path: routes.wk.whatsappAssistant.index.replace(
                `${routes.wk.index}/`,
                "",
              ),
              element: suspense(WhatsAppAssistantListPage),
            },
            {
              path: routes.wk.whatsappNumbers.index.replace(
                `${routes.wk.index}/`,
                "",
              ),
              element: suspense(WhatsAppNumbersPage),
            },
            {
              path: routes.wk.whatsappAssistant.create.replace(
                `${routes.wk.index}/`,
                "",
              ),
              element: suspense(WhatsAppAssistantCreatePage),
            },
            {
              path: routes.wk.whatsappAssistant
                .edit(":id")
                .replace(`${routes.wk.index}/`, ""),
              element: suspense(WhatsAppAssistantCreatePage),
            },
            {
              path: routes.wk.whatsappAssistant
                .details(":id")
                .replace(`${routes.wk.index}/`, ""),
              element: suspense(WhatsAppAssistantViewPage),
            },
            {
              path: routes.wk.playground.replace(`${routes.wk.index}/`, ""),
              element: suspense(WhatsAppPlaygroundPage),
            },
            {
              path: routes.wk.apiTools.replace(`${routes.wk.index}/`, ""),
              element: suspense(ApiToolsPage),
            },
          ],
        },
        {
          path: routes.common.wallet.slice(1),
          element: suspense(OrganizationWalletPage),
        },
      ],
    },
    {
      path: routes.admin.index,
      element: <AdminProtectedRoutes />,
      children: [
        { index: true, element: suspense(AdminDashboardPage) },
        {
          path: routes.admin.organizations.replace(
            `${routes.admin.index}/`,
            "",
          ),
          element: suspense(OrganizationPage),
        },
        {
          path: routes.admin.callStats.replace(`${routes.admin.index}/`, ""),
          element: suspense(CallStatsPage),
        },
      ],
    },
    { path: "*", element: suspense(PageNotFound) },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
