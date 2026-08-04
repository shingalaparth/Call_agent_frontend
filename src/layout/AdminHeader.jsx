import { useSidebar } from "@/shared/ui/sidebar";
import { PanelRight } from "lucide-react";

const AdminHeader = () => {
  const { toggleSidebar } = useSidebar();

  return (
    <header className="px-6 py-3 flex items-center gap-3 border-b border-border/50">
      <button
        type="button"
        className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer flex-shrink-0"
        onClick={toggleSidebar}
      >
        <PanelRight className="rotate-180" size={16} />
      </button>
      <span className="text-sm font-medium text-foreground">Admin Panel</span>
    </header>
  );
};

export default AdminHeader;
