import AppSidebar from "@/layout/AppSidebar";
import Header from "@/layout/Header";
import { SidebarProvider } from "@/shared/ui/sidebar";

const Layout = ({ children }) => {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-hidden w-full h-full py-2 px-4">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Layout;
