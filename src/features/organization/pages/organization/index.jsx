import { routes } from "@/app/routes/paths";
import CreateOrganizationModal from "@/features/organization/components/CreateOrganizationModal";
import {
  getOrganizationListAPI,
  organizationState,
} from "@/features/organization/store/organizationSlice";
import ArchiveToggleModal from "@/shared/components/ArchiveToggleModal";
import { ORG_CARD_PERMISSION } from "@/shared/constants/roles";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Archive, ArchiveRestore, ArrowRight, Building2, ChevronDown, ChevronRight, MoreVertical, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CardSkeleton from "@/shared/components/CardSkeleton";
import EntitySearchInput from "@/shared/components/EntitySearchInput";
import { getAvatarStyle, getInitials } from "@/shared/utils/cardHelpers";

// ---------------------------------------------------------------------------
// Individual org card
// ---------------------------------------------------------------------------
const OrganizationCard = ({ item, userRole, onNavigate, onOpenArchive }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const isArchived = Boolean(item?.archivedAt);
  const canManage = ORG_CARD_PERMISSION.includes(userRole);
  const avatarStyle = getAvatarStyle(item.name);
  const initials = getInitials(item.name);

  return (
    <div
      className="relative p-5 rounded-xl text-card-foreground bg-card border border-border transition-all duration-200 hover:border-primary/30 hover:shadow-md cursor-pointer group"
      onClick={() => onNavigate(item)}
    >
      {/* Archive diagonal stripe overlay */}
      {isArchived && (
        <div
          className="absolute inset-0 rounded-xl pointer-events-none opacity-15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 10px, currentColor 10px, currentColor 12px)",
          }}
        />
      )}

      {/* Card header row */}
      <div className="flex justify-between items-start gap-2 mb-4">
        {/* Avatar + name */}
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 border"
            style={avatarStyle}
          >
            {initials}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-base leading-tight truncate">
              {item.name}
            </p>
            {isArchived && (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                <Archive className="h-3 w-3" />
                Archived
              </span>
            )}
          </div>
        </div>

        {/* Dropdown — only for permitted roles */}
        {canManage && (
          <div
            className="flex items-center flex-shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7 opacity-60 group-hover:opacity-100 transition-opacity">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent>
                <DropdownMenuItem
                  className="cursor-pointer"
                  onSelect={() => {
                    setMenuOpen(false);
                    onOpenArchive(item);
                  }}
                >
                  {isArchived ? (
                    <>
                      <ArchiveRestore className="mr-2 h-4 w-4" />
                      Unarchive
                    </>
                  ) : (
                    <>
                      <Archive className="mr-2 h-4 w-4" />
                      Archive
                    </>
                  )}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>

      {/* Open button */}
      <Button
        variant="default"
        aria-label={`Open ${item.name}`}
        className="w-full mt-1 gap-2"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(item);
        }}
      >
        Open Organization
        <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
const OrganizationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [userRole, setUserRole] = useState(null);
  const [archiveItem, setArchiveItem] = useState(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [organizationModelOpen, setOrganizationModelOpen] = useState(false);
  const [organizationListArray, setOrganizationListArray] = useState([]);

  const { organizationList } = useSelector((state) => state?.organization);

  useEffect(() => {
    const role = localStorage.getItem("role");
    setUserRole(role);
  }, []);

  useEffect(() => {
    dispatch(
      organizationState([{ key: "organizationDetail.data", value: null }]),
    );
    dispatch(getOrganizationListAPI());
  }, [dispatch]);

  useEffect(() => {
    if (!organizationList?.data) return;
    setOrganizationListArray(organizationList.data);
  }, [organizationList?.data]);

  const handleNavigate = (item) => {
    localStorage.setItem("organization", item?._id);
    navigate(routes.org.get(item.slug));
  };

  const handleOpenArchive = (item) => {
    setArchiveItem(item);
    setArchiveOpen(true);
  };

  const [showArchived, setShowArchived] = useState(false);

  const isLoading = organizationList?.loading;
  const activeOrgs = organizationListArray.filter((o) => !o.archivedAt);
  const archivedOrgs = organizationListArray.filter((o) => Boolean(o.archivedAt));
  const isEmpty = organizationList?.data?.length === 0 && !isLoading;

  return (
    <div className="h-full overflow-y-auto">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Organizations</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Select an organization to manage its workspaces and settings
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <EntitySearchInput
            items={organizationListArray}
            onSelect={handleNavigate}
            placeholder="Search organizations…"
          />
          {ORG_CARD_PERMISSION.includes(userRole) && (
            <Button
              onClick={() => setOrganizationModelOpen(true)}
              className="flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              New Organization
            </Button>
          )}
        </div>
      </div>

      {/* Grid — loading skeletons */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-3 md:pb-6 lg:pb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {isEmpty && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <div className="bg-primary/10 rounded-2xl p-5">
            <Building2 className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">
              No organizations yet
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
              Create your first organization to start managing voice assistants
              and workspaces.
            </p>
          </div>
          {ORG_CARD_PERMISSION.includes(userRole) && (
            <Button
              onClick={() => setOrganizationModelOpen(true)}
              className="flex items-center gap-2 mt-2"
            >
              <Plus className="h-4 w-4" />
              New Organization
            </Button>
          )}
        </div>
      )}

      {/* Active organizations */}
      {!isLoading && activeOrgs.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-3 md:pb-6 lg:pb-8">
          {activeOrgs.map((item) => (
            <OrganizationCard
              key={item?._id || item?.slug}
              item={item}
              userRole={userRole}
              onNavigate={handleNavigate}
              onOpenArchive={handleOpenArchive}
            />
          ))}
        </div>
      )}

      {/* Archived organizations */}
      {!isLoading && archivedOrgs.length > 0 && (
        <div className="mt-4 mb-8">
          <button
            onClick={() => setShowArchived((v) => !v)}
            className="flex items-center gap-2 mb-4 w-full group"
          >
            <Archive className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Archived ({archivedOrgs.length})
            </span>
            <div className="flex-1 h-px bg-border" />
            {showArchived ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            ) : (
              <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            )}
          </button>

          {showArchived && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {archivedOrgs.map((item) => (
                <OrganizationCard
                  key={item?._id || item?.slug}
                  item={item}
                  userRole={userRole}
                  onNavigate={handleNavigate}
                  onOpenArchive={handleOpenArchive}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {organizationModelOpen && (
        <CreateOrganizationModal
          open={organizationModelOpen}
          setOpen={setOrganizationModelOpen}
        />
      )}

      {archiveOpen && (
        <ArchiveToggleModal
          open={archiveOpen}
          setOpen={setArchiveOpen}
          item={archiveItem}
          type="organization"
          onSuccess={() => dispatch(getOrganizationListAPI())}
        />
      )}
    </div>
  );
};

export default OrganizationPage;
