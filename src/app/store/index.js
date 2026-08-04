import adminReducer from "@/features/admin/store/adminSlice";
import apiToolsReducer from "@/features/apiTools/store/apiToolsSlice";
import authReducer from "@/features/auth/store/authSlice";
import calendarReducer from "@/features/calendar/store/calendarSlice";
import campaignReducer from "@/features/campaign/store/campaignSlice";
import googleIntegrationReducer from "@/features/integrations/store/googleSlice";
import integrationReducer from "@/features/integrations/store/integrationSlice";
import knowledgeBaseReducer from "@/features/knowledgeBase/store/knowledgeBaseSlice";
import metricsReducer from "@/features/metrics/store/metricsSlice";
import numberPoolReducer from "@/features/numberPool/store/numberPoolSlice";
import shopifyOnboardingReducer from "@/features/onboarding/store/shopifyOnboardingSlice";
import billingReportsReducer from "@/features/organization/store/billingReportsSlice";
import organizationReducer from "@/features/organization/store/organizationSlice";
import showcaseReducer from "@/features/showcase/store/showcaseSlice";
import userHistoryReducer from "@/features/userHistory/store/userHistorySlice";
import usersReducer from "@/features/users/store/userSlice";
import voiceAssistantReducer from "@/features/voiceAssistant/store/voiceAssistantSlice";
import subscriptionReducer from "@/features/wallet/store/subscriptionSlice";
import walletReducer from "@/features/wallet/store/walletSlice";
import whatsappAssistantReducer from "@/features/whatsappAssistant/store/whatsappAssistantSlice";
import whatsappNumbersReducer from "@/features/whatsappNumbers/store/whatsappNumbersSlice";
import whatsappPlaygroundReducer from "@/features/whatsappPlayground/store/whatsappPlaygroundSlice";
import workspaceReducer from "@/features/workspace/store/workspaceSlice";
import commonReducer from "@/shared/store/commonSlice";
import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    shopifyOnboarding: shopifyOnboardingReducer,
    voiceAssistant: voiceAssistantReducer,
    whatsappAssistant: whatsappAssistantReducer,
    showcase: showcaseReducer,
    auth: authReducer,
    campaign: campaignReducer,
    user: usersReducer,
    metrics: metricsReducer,
    integration: integrationReducer,
    google: googleIntegrationReducer,
    calendar: calendarReducer,
    workspace: workspaceReducer,
    organization: organizationReducer,
    subscription: subscriptionReducer,
    wallet: walletReducer,
    knowledgeBase: knowledgeBaseReducer,
    userHistory: userHistoryReducer,
    numberPool: numberPoolReducer,
    whatsappNumbers: whatsappNumbersReducer,
    whatsappPlayground: whatsappPlaygroundReducer,
    admin: adminReducer,
    billingReports: billingReportsReducer,
    common: commonReducer,
    apiTools: apiToolsReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});
