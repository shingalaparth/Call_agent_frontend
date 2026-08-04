import AdminHeader from "@/layout/AdminHeader";
import AdminSidebar from "@/layout/AdminSidebar";
import { SidebarProvider } from "@/shared/ui/sidebar";

const AdminLayout = ({ children }) => {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <AdminSidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <AdminHeader />
          <main className="flex-1 overflow-hidden w-full h-full py-2 px-4">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AdminLayout;
