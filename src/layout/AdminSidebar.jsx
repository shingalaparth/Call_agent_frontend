import { routes } from "@/app/routes/paths";
import SignOut from "@/features/auth/components/SignOut";
import ShowToolTip from "@/shared/components/ShowToolTip";
import ThemeSwitch from "@/shared/components/ThemeSwitch";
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
import {
  Building2,
  Copyright,
  LayoutDashboard,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const isActiveRoute = (pathname, url) => pathname === url;

const menuSections = [
  {
    title: "Reporting",
    items: [
      {
        title: "Dashboard",
        url: routes.admin.index,
        icon: LayoutDashboard,
      },
      {
        title: "Call Stats",
        url: routes.admin.callStats,
        icon: PhoneCall,
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        title: "Organizations",
        url: routes.admin.organizations,
        icon: Building2,
      },
    ],
  },
];

const AdminSidebar = () => {
  const location = useLocation();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon">
      {/* HEADER */}
      <SidebarHeader className="border-b border-border bg-gradient-to-r from-primary/5 to-primary/10">
        {collapsed ? (
          <div className="flex justify-center py-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background">
              <ShieldCheck className="h-4 w-4" />
            </div>
          </div>
        ) : (
          <div className="flex justify-between items-center px-4 py-3">
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background flex-shrink-0">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-base font-bold text-foreground leading-none">
                  Admin Panel
                </span>
                <span className="text-xs text-muted-foreground mt-0.5">
                  System Reporting
                </span>
              </div>
            </div>
            <ThemeSwitch />
          </div>
        )}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            {menuSections.map((section) => (
              <div key={section.title} className="py-2">
                {!collapsed && section.title && (
                  <div className="px-4 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {section.title}
                  </div>
                )}
                <SidebarMenu>
                  {section.items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <ShowToolTip
                        tooltipContent={item.title}
                        disabled={!collapsed}
                      >
                        <SidebarMenuButton
                          asChild
                          className={`w-full h-10 px-3 rounded-lg transition-all duration-200 ${
                            isActiveRoute(location.pathname, item.url)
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
            ))}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="flex flex-col border-t border-border/50 mt-auto gap-2 py-3">
        {collapsed ? (
          <SignOut collapsed={true} />
        ) : (
          <SignOut collapsed={false} className="flex-1" />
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
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
};

export default AdminSidebar;
