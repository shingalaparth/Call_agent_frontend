import { routes } from "@/app/routes/paths";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/ui/breadcrumb";
import { useSidebar } from "@/shared/ui/sidebar";
import { routeConfig } from "@/shared/utils/breadcrumbConfig";
import { PanelRight } from "lucide-react";
import { Fragment } from "react";
import { useSelector } from "react-redux";
import {
  Link,
  matchPath,
  useLocation,
  useSearchParams,
} from "react-router-dom";

const Header = () => {
  const { toggleSidebar } = useSidebar();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Redux selectors for dynamic names
  const { campaignDetailData } = useSelector((state) => state.campaign);
  const { voiceAssistantDetails } = useSelector((state) => state.voiceAssistant);

  const generateBreadcrumbs = () => {
    const pathname = location.pathname;
    const crumbs = [];

    // 1. Handle Campaign Details: /workspace/campaign/:id
    const campaignMatch = matchPath(
      { path: routes.wk.campaign.get(":id"), end: true },
      pathname,
    );

    if (campaignMatch && pathname !== routes.wk.campaign.create) {
      // Parent: Campaigns
      crumbs.push({
        title: "Campaigns",
        url: routes.wk.campaign.index,
        clickable: true,
      });
      // Current: Campaign Name (or ID fallback)
      const campaignName =
        campaignDetailData?.data?.campaign_name || "Campaign Details";
      crumbs.push({
        title: campaignName,
        url: pathname,
        clickable: false,
      });
      return crumbs;
    }

    // 2. Handle Create Campaign: /workspace/campaign/create-campaign
    if (pathname === routes.wk.campaign.create) {
      const isEdit = searchParams.get("edit") === "true";
      const campaignId = searchParams.get("id");

      // Parent: Campaigns
      crumbs.push({
        title: "Campaigns",
        url: routes.wk.campaign.index,
        clickable: true,
      });

      if (isEdit && campaignId) {
        // Intermediate: Campaign Name (Clickable -> Run Page)
        const campaignName =
          campaignDetailData?.data?._id === campaignId
            ? campaignDetailData.data.campaign_name
            : "Campaign Details";

        crumbs.push({
          title: campaignName,
          url: routes.wk.campaign.get(campaignId),
          clickable: true,
        });

        // Current: Edit Campaign
        crumbs.push({
          title: "Edit Campaign",
          url: pathname,
          clickable: false,
        });
      } else {
        // Current: Create Campaign
        crumbs.push({
          title: "Create Campaign",
          url: pathname,
          clickable: false,
        });
      }
      return crumbs;
    }

    // 3. Handle Create Voice Assistant
    if (pathname === routes.wk.voiceAssistant.create) {
      crumbs.push({
        title: "Voice Assistants",
        url: routes.wk.voiceAssistant.index,
        clickable: true,
      });
      crumbs.push({
        title: "Create Voice Assistant",
        url: pathname,
        clickable: false,
      });
      return crumbs;
    }

    // 3b. Handle WhatsApp Assistant Create
    if (pathname === routes.wk.whatsappAssistant.create) {
      crumbs.push({
        title: "WhatsApp Assistants",
        url: routes.wk.whatsappAssistant.index,
        clickable: true,
      });
      crumbs.push({
        title: "Create WhatsApp Assistant",
        url: pathname,
        clickable: false,
      });
      return crumbs;
    }

    // 3c. Handle WhatsApp Assistant Edit: /workspace/whatsapp-assistant/edit/:id
    const whatsappEditMatch = matchPath(
      { path: routes.wk.whatsappAssistant.edit(":id"), end: true },
      pathname,
    );

    if (whatsappEditMatch) {
      crumbs.push({
        title: "WhatsApp Assistants",
        url: routes.wk.whatsappAssistant.index,
        clickable: true,
      });
      crumbs.push({
        title: "Edit WhatsApp Assistant",
        url: pathname,
        clickable: false,
      });
      return crumbs;
    }

    // 3d. Handle WhatsApp Assistant Details: /workspace/whatsapp-assistant/:id
    const whatsappDetailsMatch = matchPath(
      { path: routes.wk.whatsappAssistant.details(":id"), end: true },
      pathname,
    );

    if (whatsappDetailsMatch) {
      crumbs.push({
        title: "WhatsApp Assistants",
        url: routes.wk.whatsappAssistant.index,
        clickable: true,
      });
      crumbs.push({
        title: "Sessions",
        url: pathname,
        clickable: false,
      });
      return crumbs;
    }

    // 4. Handle Voice Assistant Details: /workspace/voice-assistant/:assistantId
    const assistantMatch = matchPath(
      { path: routes.wk.voiceAssistant.details(":assistantId"), end: true },
      pathname,
    );

    if (assistantMatch) {
      const { assistantId } = assistantMatch.params;
      // Parent: Voice Assistants (Clickable)
      crumbs.push({
        title: "Voice Assistants",
        url: routes.wk.voiceAssistant.index,
        clickable: true,
      });
      // Current: Assistant Name
      const assistantData = voiceAssistantDetails?.data;
      const assistantName =
        assistantData?._id === assistantId
          ? assistantData.name
          : assistantId;
      crumbs.push({
        title: assistantName,
        url: pathname,
        clickable: false,
      });
      return crumbs;
    }

    // 5. Handle user History Details: /workspace/user-history/:number
    const userHistoryMatch = matchPath(
      { path: routes.wk.userHistory.get(":number"), end: true },
      pathname,
    );

    if (userHistoryMatch) {
      const { number } = userHistoryMatch.params;
      // Parent: Phone History
      crumbs.push({
        title: "User History",
        url: routes.wk.userHistory.index,
        clickable: true,
      });
      // Current: Number
      crumbs.push({
        title: decodeURIComponent(number),
        url: pathname,
        clickable: false,
      });
      return crumbs;
    }

    // 6. Default/Config-based Breadcrumbs
    const matchedRoute = routeConfig.find((route) =>
      matchPath({ path: route.path, end: true }, pathname),
    );

    if (matchedRoute) {
      return [
        {
          title: matchedRoute.title,
          url: pathname,
          clickable: false,
        },
      ];
    }

    // Fallback
    if (pathname === "/") {
      return [{ title: "Metrics", url: "/", clickable: false }];
    }

    const segments = pathname.split("/").filter(Boolean);
    if (segments.length > 0) {
      const lastSegment = segments[segments.length - 1];
      const title = lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1);
      return [{ title, url: pathname, clickable: false }];
    }

    return [{ title: "Metrics", url: "/", clickable: false }];
  };

  const breadcrumbs = generateBreadcrumbs();

  return (
    <header className="px-6 py-3 flex items-center gap-3 border-b border-border/50">
      <button
        type="button"
        className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer flex-shrink-0"
        onClick={toggleSidebar}
      >
        <PanelRight className="rotate-180" size={16} />
      </button>

      <Breadcrumb>
        <BreadcrumbList>
          {breadcrumbs.map((crumb, index) => (
            <Fragment key={index}>
              {index > 0 && (
                <BreadcrumbSeparator className="text-muted-foreground/40" />
              )}
              <BreadcrumbItem>
                {crumb.clickable ? (
                  <BreadcrumbLink
                    asChild
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Link to={crumb.url}>{crumb.title}</Link>
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage className="text-sm font-medium text-foreground">
                    {crumb.title}
                  </BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </header>
  );
};

export default Header;
