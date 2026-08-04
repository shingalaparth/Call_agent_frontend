import { routes } from "@/app/routes/paths";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { SWITCH_ORG } from "@/shared/constants/roles";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { ArrowLeftRight, X } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";

const SwitchOrganizationButton = ({ userRole, collapsed }) => {
  const { data, loading } = useSelector((state) => state.user.profileDetails);
  const organization = data?.organization ?? [];
  const currentOrgId = localStorage.getItem("organization");

  const currentOrg = organization.find((org) => org._id === currentOrgId);
  const otherOrgs = organization.filter((org) => org._id !== currentOrgId);

  const [switchModelOpen, setSwitchModelOpen] = useState(false);

  const handleSwitchOrg = (org) => {
    localStorage.removeItem("standAlone");
    localStorage.setItem("organization", org._id);
    localStorage.setItem("role", org.role);

    if (org.standAlone === true) {
      localStorage.setItem("standAlone", "true");
      localStorage.setItem("workspace", org.workspace);
      window.location.href = routes.wk.index;
    } else {
      localStorage.removeItem("workspace");
      window.location.href = routes.org.get(org.slug);
    }
  };

  const handleClose = () => {
    setSwitchModelOpen(false);
  };

  if (SWITCH_ORG.includes(userRole)) {
    return (
      <>
        <ShowToolTip tooltipContent="Switch Organization" disabled={!collapsed}>
          <Button
            variant="outline"
            size="sm"
            className="w-full gap-2 border-border/50 hover:bg-accent"
            onClick={() => setSwitchModelOpen(true)}
          >
            <ArrowLeftRight className="h-4 w-4" />
            {!collapsed && "Switch Organization"}
          </Button>
        </ShowToolTip>

        {switchModelOpen && (
          <Dialog open={switchModelOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
              <DialogHeader className="flex flex-row items-center justify-between">
                <DialogTitle className="text-foreground">
                  Select Organization
                </DialogTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleClose}
                  className="h-8 w-8 rounded-full hover:bg-muted"
                >
                  <X className="h-4 w-4" />
                </Button>
              </DialogHeader>

              <div className="py-4 max-h-96 overflow-y-auto space-y-6">
                {/* Current Organization */}
                {currentOrg && (
                  <div>
                    <h3 className="text-xs text-muted-foreground mb-2">
                      Current Organization
                    </h3>
                    <div className="p-2 rounded-md bg-muted text-sm font-medium">
                      {currentOrg.name}
                    </div>
                  </div>
                )}

                {/* Remaining Organizations */}
                {otherOrgs.length > 0 && (
                  <div>
                    <h3 className="text-xs text-muted-foreground mb-2">
                      Switch To
                    </h3>
                    <div className="space-y-2">
                      {otherOrgs.map((org) => (
                        <p
                          key={org._id}
                          className="p-2 rounded-md cursor-pointer hover:bg-accent transition-colors text-sm"
                          onClick={() => handleSwitchOrg(org)}
                        >
                          {org.name}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {loading && <div className="text-center py-8">Loading...</div>}

                {!loading && organization.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No organizations found
                  </div>
                )}
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={handleClose}>
                  Cancel
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </>
    );
  }
};

export default SwitchOrganizationButton;
