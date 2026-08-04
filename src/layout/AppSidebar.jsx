import { routes } from "@/app/routes/paths";
import SignOut from "@/features/auth/components/SignOut";
import SwitchOrganizationButton from "@/features/organization/components/SwitchOrganizationButton";
import { getOrganizationDetailAPI } from "@/features/organization/store/organizationSlice";
import { convertCredit } from "@/features/wallet/utils/credit";
import { workspaceDetailApi } from "@/features/workspace/store/workspaceSlice";
import CallManager from "@/shared/components/CallManager";
import ShowToolTip from "@/shared/components/ShowToolTip";
import ThemeSwitch from "@/shared/components/ThemeSwitch";
import {
  DEVELOPER_PAGE,
  ORG_PAGE,
  PHONE_NUMBER_PAGE,
  USER_PAGE,
  WORKSPACE_PAGE,
} from "@/shared/constants/roles";
import { backendVersionApi } from "@/shared/store/commonSlice";
import { Button } from "@/shared/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/shared/ui/sidebar";
import { Skeleton } from "@/shared/ui/skeleton";
import {
  Bot,
  BriefcaseBusiness,
  Calendar,
  ChartColumn,
  ChevronRight,
  Code2,
  Computer,
  Copyright,
  ExternalLink,
  Files,
  FlaskConical,
  Info,
  LifeBuoy,
  LogsIcon,
  Megaphone,
  MessageCircle,
  Phone,
  PhoneCall,
  Receipt,
  ServerCog,
  Users,
  Wallet,
  Wrench,
} from "lucide-react";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { BsPersonWorkspace } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

const orgBase = routes.org.index;

const isActiveRoute = (pathname, url) =>
  url === routes.wk.index ? pathname === url : pathname.startsWith(url);

const AppSidebar = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  const scrollWrapperRef = useRef(null);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);

  const [userRole, setUserRole] = useState(null);
  const { workspaceDetail } = useSelector((state) => state.workspace);
  const workspaceName = workspaceDetail?.data?.name;

  const standAlone = localStorage.getItem("standAlone") === "true";
  const isOrganizationRoute =
    location.pathname.startsWith("/organization") ||
    (location.pathname === routes.common.wallet && !standAlone);
  const { organizationDetail } = useSelector((state) => state?.organization);
  const { backendVersion, frontendVersion } = useSelector(
    (state) => state?.common,
  );
  useEffect(() => {
    const role = localStorage.getItem("role");
    setUserRole(role);
  }, []);

  useEffect(() => {
    dispatch(backendVersionApi());
  }, [dispatch]);

  // -----------------------
  // MENU SECTIONS
  // -----------------------
  const menuSections = isOrganizationRoute
    ? [
        {
          title: "",
          items: [
            {
              title: "Workspaces",
              url: organizationDetail?.data?.slug
                ? routes.org.get(organizationDetail.data.slug)
                : routes.org.index,
              icon: BriefcaseBusiness,
              isShow:
                (organizationDetail?.data?.slug &&
                  WORKSPACE_PAGE.includes(userRole)) ||
                false,
            },
            {
              title: "Call Stats",
              url: routes.org.callStats,
              icon: ChartColumn,
              isShow: !!organizationDetail?.data?.slug,
            },
            {
              title: "Phone Numbers",
              url: routes.org.numberPool,
              icon: Phone,
              isShow:
                (organizationDetail?.data?.slug &&
                  PHONE_NUMBER_PAGE.includes(userRole)) ||
                false,
            },
            {
              title: "Users",
              url: routes.org.users,
              icon: Users,
              isShow:
                (organizationDetail?.data?.slug &&
                  USER_PAGE.includes(userRole)) ||
                false,
            },
            {
              title: "Billing Reports",
              url: routes.org.billingReports,
              icon: Receipt,
              isShow: !!organizationDetail?.data?.slug,
            },
            {
              title: "Developer",
              url: routes.org.developer,
              icon: Code2,
              isShow:
                (organizationDetail?.data?.slug &&
                  DEVELOPER_PAGE.includes(userRole)) ||
                false,
            },
          ],
        },
      ]
    : [
        {
          title: "Voice Assistant",
          items: [
            {
              title: "Metrics",
              url: routes.wk.index,
              icon: ChartColumn,
              isShow: true,
            },
            {
              title: "Agents",
              url: routes.wk.voiceAssistant.index,
              icon: Bot,
              isShow: true,
            },
            {
              title: "Campaign",
              url: routes.wk.campaign.index,
              icon: Megaphone,
              isShow: true,
            },
          ],
        },

        {
          title: "WhatsApp",
          items: [
            {
              title: "Agents",
              url: routes.wk.whatsappAssistant.index,
              icon: MessageCircle,
              isShow: true,
            },
            {
              title: "Playground",
              url: routes.wk.playground,
              icon: FlaskConical,
              isShow: true,
            },
            {
              title: "Numbers",
              url: routes.wk.whatsappNumbers.index,
              icon: Phone,
              isShow: true,
            },
          ],
        },

        {
          title: "Logs",
          items: [
            {
              title: "Call Logs",
              url: routes.wk.callLogs,
              icon: LogsIcon,
              isShow: true,
            },
            {
              title: "User History",
              url: routes.wk.userHistory.index,
              icon: PhoneCall,
              isShow: true,
            },
          ],
        },

        {
          title: "System",
          items: [
            {
              title: "Integration",
              url: routes.wk.integration,
              icon: ServerCog,
              isShow: true,
            },
            {
              title: "Knowledge Base",
              url: routes.wk.knowledgeBase,
              icon: Files,
              isShow: workspaceDetail?.data?.knowledgeBaseEnabled || false,
            },
            {
              title: "API Tools",
              url: routes.wk.apiTools,
              icon: Wrench,
              isShow: workspaceDetail?.data?.apiToolEnabled || false,
            },
            {
              title: "Calendar",
              url: routes.wk.calendar,
              icon: Calendar,
              isShow: workspaceDetail?.data?.googleCalendarConnected || false,
            },
            {
              title: "Phone Numbers",
              url: routes.wk.numberPool,
              icon: Phone,
              isShow: standAlone && PHONE_NUMBER_PAGE.includes(userRole),
            },
            {
              title: "Users",
              url: routes.wk.users,
              icon: Users,
              isShow: standAlone && USER_PAGE.includes(userRole),
            },
          ],
        },

        {
          title: "Apps",
          items: [
            {
              title: "Custom Apps",
              url: routes.wk.customApps.index,
              icon: Computer,
              isShow:
                Array.isArray(workspaceDetail?.data?.iframeUrl) &&
                workspaceDetail?.data?.iframeUrl.length > 0,
            },
          ],
        },
      ];

  const checkScroll = useCallback(() => {
    const el = scrollWrapperRef.current?.querySelector(
      '[data-slot="sidebar-content"]',
    );
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    setCanScrollUp(scrollTop > 0);
    setCanScrollDown(scrollTop + clientHeight < scrollHeight - 1);
  }, []);

  useEffect(() => {
    const el = scrollWrapperRef.current?.querySelector(
      '[data-slot="sidebar-content"]',
    );
    if (!el) return;

    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    const observer = new ResizeObserver(checkScroll);
    observer.observe(el);

    return () => {
      el.removeEventListener("scroll", checkScroll);
      observer.disconnect();
    };
  }, [checkScroll, isOrganizationRoute, workspaceDetail]);

  const creditBalance = isOrganizationRoute
    ? organizationDetail?.data?.credit_balance ?? 0
    : workspaceDetail?.data?.credit_balance ?? 0;

  const walletLoading = isOrganizationRoute
    ? organizationDetail?.loading
    : workspaceDetail?.loading;

  const hasWalletData = isOrganizationRoute
    ? organizationDetail?.data?.credit_balance != null
    : workspaceDetail?.data?.credit_balance != null;

  const isLowCredit = creditBalance < 60;
  const creditInMinutes = convertCredit(creditBalance) ?? 0;

  useEffect(() => {
    if (!isOrganizationRoute) {
      dispatch(workspaceDetailApi());
      if (standAlone && location.pathname === routes.common.wallet)
        dispatch(getOrganizationDetailAPI());
      return;
    }
    // ONLY call org detail API for /organization/:slug
    if (location.pathname !== orgBase && location.pathname !== `${orgBase}/`) {
      dispatch(getOrganizationDetailAPI());
    }
  }, [isOrganizationRoute, location.pathname, dispatch, standAlone]);

  const onSupport = () => {
    // Ananta AI: set this to your own support/helpdesk URL.
    window.open(
      "https://your-domain.example/support",
      "_blank",
      "noopener,noreferrer",
    );
  };

  // Context info for workspace/organization
  const contextInfo = isOrganizationRoute
    ? {
        name: organizationDetail?.data?.name || "Organization",
        canNavigate: ORG_PAGE.includes(userRole),
        navigateTo: ORG_PAGE.includes(userRole)
          ? routes.admin.organizations
          : null,
        icon: BriefcaseBusiness,
      }
    : {
        name: workspaceName || "Workspace",
        canNavigate:
          !standAlone &&
          WORKSPACE_PAGE.includes(userRole) &&
          workspaceDetail?.data?.organization?.slug,
        navigateTo: workspaceDetail?.data?.organization?.slug
          ? routes.org.get(workspaceDetail?.data?.organization?.slug)
          : null,
        icon: BsPersonWorkspace,
      };

  const versionTooltip = (
    <div className="text-xs space-y-1">
      <div className="font-semibold">Version</div>
      <div className="flex justify-between gap-4">
        <span className="">Frontend</span>
        <span className="font-mono">v{frontendVersion}</span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="">Backend</span>
        <span className="font-mono">v{backendVersion?.version || "—"}</span>
      </div>
    </div>
  );

  return (
    <Fragment>
      <div className="relative">
        <Sidebar
          collapsible="icon"
          className="bg-card border-r border-border/50 h-screen relative transition-all duration-300"
          style={{ "--sidebar-width": collapsed ? "64px" : "280px" }}
        >
          {/* HEADER */}
          <SidebarHeader className="border-b border-border bg-gradient-to-r from-primary/5 to-primary/10">
            {collapsed ? (
              <span className="text-center text-xl font-bold text-primary">
                V
              </span>
            ) : (
              <div className="flex justify-between items-center px-4 py-3">
                <h1 className="text-xl md:text-2xl text-foreground font-bold">
                  Voice <span className="highlights">Agents</span>
                </h1>
                <ThemeSwitch />
              </div>
            )}
          </SidebarHeader>

          {/* CONTENT */}
          <div
            ref={scrollWrapperRef}
            className="relative flex-1 min-h-0 flex flex-col"
          >
            <SidebarContent className="bg-card overflow-y-auto">
              <SidebarGroup>
                <SidebarGroupContent>
                  {/* WORKSPACE/ORGANIZATION */}
                  {!collapsed && (
                    <div>
                      {contextInfo.canNavigate && contextInfo.navigateTo ? (
                        <Link
                          to={contextInfo.navigateTo}
                          className="flex items-center justify-between p-3 rounded-lg bg-primary/5 hover:bg-primary/10 border border-primary/20 transition-all group"
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div className="p-2 rounded-md bg-primary/10 group-hover:bg-primary/20 transition-colors">
                              <contextInfo.icon className="h-4 w-4 text-primary" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                                {isOrganizationRoute
                                  ? "Organization"
                                  : "Workspace"}
                              </p>
                              <p className="text-sm font-semibold text-foreground truncate">
                                {contextInfo.name}
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                        </Link>
                      ) : (
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border/50">
                          <div className="p-2 rounded-md bg-primary/10">
                            <contextInfo.icon className="h-4 w-4 text-primary" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                              {isOrganizationRoute
                                ? "Organization"
                                : "Workspace"}
                            </p>
                            <p className="text-sm font-semibold text-foreground truncate">
                              {contextInfo.name}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {menuSections.map(
                    (section) =>
                      section.items.some((i) => i.isShow) && (
                        <div key={section.title} className="py-2">
                          {/* Section Title */}
                          {!collapsed && section.title && (
                            <div className="px-4 py-1 text-xs font-semibold uppercase tracking-wider">
                              {section.title}
                            </div>
                          )}

                          {/* Menu */}
                          <SidebarMenu>
                            {section.items
                              .filter((item) => item.isShow)
                              .map((item) => (
                                <SidebarMenuItem key={item.title}>
                                  <ShowToolTip
                                    tooltipContent={item.title}
                                    disabled={!collapsed}
                                  >
                                    <SidebarMenuButton
                                      asChild
                                      className={`w-full h-10 px-3 rounded-lg transition-all duration-200 ${
                                        isActiveRoute(
                                          location.pathname,
                                          item.url,
                                        )
                                          ? "bg-primary text-primary-foreground shadow-sm"
                                          : "text-muted-foreground hover:bg-accent hover:text-foreground"
                                      }`}
                                    >
                                      <Link to={item.url}>
                                        <item.icon className="h-4 w-4" />
                                        {!collapsed && (
                                          <span className="font-medium text-sm">
                                            {item.title}
                                          </span>
                                        )}
                                      </Link>
                                    </SidebarMenuButton>
                                  </ShowToolTip>
                                </SidebarMenuItem>
                              ))}
                          </SidebarMenu>
                        </div>
                      ),
                  )}
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>

            {!collapsed && (
              <>
                <div
                  className={`pointer-events-none absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-card-foreground to-transparent z-10 transition-opacity duration-300 ${
                    canScrollUp ? "opacity-10" : "opacity-0"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-card-foreground to-transparent z-10 transition-opacity duration-300 ${
                    canScrollDown ? "opacity-10" : "opacity-0"
                  }`}
                />
              </>
            )}
          </div>

          {/* Footer */}
          <SidebarFooter className="flex flex-col border-t border-border/50 mt-auto">
            {hasWalletData && (
              <>
                {/* WALLET SECTION */}
                {collapsed ? (
                  //COLLAPSED → Wallet icon only
                  <ShowToolTip tooltipContent="Wallet">
                    <Button
                      asChild
                      size="icon"
                      variant="outline"
                      className="w-full border-border/50 hover:bg-accent"
                    >
                      <Link to={routes.common.wallet}>
                        <Wallet className="h-4 w-4" />
                      </Link>
                    </Button>
                  </ShowToolTip>
                ) : (
                  // EXPANDED → Wallet with credit details
                  <Link
                    to={routes.common.wallet}
                    className="block p-3 rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 hover:border-primary/40 hover:from-primary/15 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-md bg-primary/15 group-hover:bg-primary/25 transition-colors">
                          <Wallet className="h-3.5 w-3.5 text-primary" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Wallet
                        </span>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground/50 group-hover:text-primary transition-colors" />
                    </div>

                    {walletLoading ? (
                      <div className="space-y-1.5">
                        <Skeleton className="w-2/3 h-6" />
                        <Skeleton className="w-full h-4" />
                      </div>
                    ) : (
                      <>
                        <div className="flex items-baseline gap-1.5">
                          <span
                            className={`text-2xl font-bold leading-none ${
                              isLowCredit
                                ? "text-destructive"
                                : "text-foreground"
                            }`}
                          >
                            {creditInMinutes}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            credits
                          </span>
                        </div>
                        {isLowCredit ? (
                          <p className="text-xs text-destructive mt-1.5 flex items-center gap-1.5">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-destructive flex-shrink-0" />
                            Low balance — add credits
                          </p>
                        ) : (
                          <p className="text-xs text-muted-foreground mt-1.5">
                            1 credit = 1 minute of calls
                          </p>
                        )}
                      </>
                    )}
                  </Link>
                )}
              </>
            )}

            {/*SWITCH ORG  */}
            {(isOrganizationRoute || standAlone) && (
              <SwitchOrganizationButton
                userRole={userRole}
                collapsed={collapsed}
              />
            )}

            {collapsed ? (
              <>
                <ShowToolTip tooltipContent="Visit Support Site">
                  <Button
                    variant="outline"
                    className="w-full border-border/50 hover:bg-accent"
                    onClick={onSupport}
                  >
                    <LifeBuoy className="h-4 w-4" />
                  </Button>
                </ShowToolTip>
                <SignOut collapsed={collapsed} />
              </>
            ) : (
              <div className="flex gap-2">
                <ShowToolTip tooltipContent="Visit Support Site">
                  <Button
                    variant="outline"
                    className="flex-1 border-border/50 hover:bg-accent"
                    onClick={onSupport}
                  >
                    <LifeBuoy className="h-4 w-4" />
                    Support
                  </Button>
                </ShowToolTip>
                <SignOut collapsed={false} className="flex-1" />
              </div>
            )}

            {!collapsed && (
              <div className="w-full text-center text-xs text-muted-foreground flex items-center justify-center gap-1">
                <Copyright className="h-3 w-3" />
                <span>{new Date().getFullYear()} Ananta AI by</span>
                <a
                  href="https://your-domain.example/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-foreground/60"
                >
                  Ananta AI
                </a>
                <ShowToolTip tooltipContent={versionTooltip}>
                  <Info className="!h-3 !w-3 cursor-pointer" />
                </ShowToolTip>
              </div>
            )}
          </SidebarFooter>
        </Sidebar>
      </div>
      <CallManager />
    </Fragment>
  );
};

export default AppSidebar;
