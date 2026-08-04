import { routes } from "@/app/routes/paths";
import PurchaseSubscriptionModal from "@/features/organization/components/PurchaseSubscriptionModal";
import { useSubscription } from "@/features/wallet/hooks/useSubscription";
import DeleteWorkspaceModal from "@/features/workspace/components/DeleteWorkspaceModal";
import WorkspaceOnboardingModal from "@/features/workspace/components/onboarding/WorkspaceOnboardingModal";
import { getWorkspaceListAPI } from "@/features/workspace/store/workspaceSlice";
import ArchiveToggleModal from "@/shared/components/ArchiveToggleModal";
import {
  ADMIN_ROLES,
  WORKSPACE_CARD_PERMISSION,
} from "@/shared/constants/roles";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { formatDate } from "@/shared/utils/date";
import {
  Archive,
  ArchiveRestore,
  ArrowRight,
  CalendarIcon,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Layers,
  MoreVertical,
  PhoneCall,
  Plus,
  Timer,
  Trash2,
  TrendingUp,
  Wallet,
} from "lucide-react";

import CardSkeleton from "@/shared/components/CardSkeleton";
import EntitySearchInput from "@/shared/components/EntitySearchInput";
import { getAvatarStyle, getInitials } from "@/shared/utils/cardHelpers";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const WorkspacePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [showArchived, setShowArchived] = useState(false);
  const [deleteWorkspace, setDeleteWorkspace] = useState(null);
  const [archiveItem, setArchiveItem] = useState(null);
  const [archiveOpen, setArchiveOpen] = useState(false);

  const { workspaceList = {} } = useSelector((state) => state.workspace);
  const organization = useSelector(
    (state) => state?.user?.profileDetails?.data?.organization,
  );
  const { organizationDetail } = useSelector((state) => state?.organization);
  const orgSubscription = organizationDetail?.data?.subscription;

  const isAffiliated = organizationDetail?.data?.isAffiliated;

  const subscription = useMemo(
    () => ({
      active:
        isAffiliated === false ||
        organization?.subscription?.status === "active" ||
        orgSubscription?.status === "active",
    }),
    [organization?.subscription?.status, orgSubscription?.status, isAffiliated],
  );

  const userRole = useMemo(() => localStorage.getItem("role"), []);

  const { onPayment, isLoading: paymentLoading } = useSubscription();

  const isLoading = workspaceList?.loading;

  const allWorkspaces = workspaceList?.data || [];
  const activeWorkspaces = allWorkspaces.filter((w) => !w.archivedAt);
  const archivedWorkspaces = allWorkspaces.filter((w) => Boolean(w.archivedAt));
  const isEmpty = allWorkspaces.length === 0 && !isLoading;

  const handleClose = () => {
    setIsOpen(false);
    dispatch(getWorkspaceListAPI());
  };

  const handleCloseDelete = () => {
    setIsDelete(false);
    setDeleteWorkspace(null);
  };

  const canFetchWorkspaces =
    subscription.active || ADMIN_ROLES.includes(userRole);

  useEffect(() => {
    if (canFetchWorkspaces) {
      dispatch(getWorkspaceListAPI());
    }
  }, [dispatch, canFetchWorkspaces]);

  const handleArchiveToggle = (workspace) => {
    setArchiveItem(workspace);
    setArchiveOpen(true);
  };

  const onDelete = (event, workspace) => {
    event.stopPropagation();
    setDeleteWorkspace(workspace);
    setIsDelete(true);
  };

  const onVisit = (event, workspace) => {
    event.stopPropagation();
    localStorage.setItem("workspace", workspace?._id);
    navigate(routes.wk.index);
  };

  const navigateWallet = () => {
    navigate(routes.common.wallet);
  };

  const stats = [
    {
      title: "Total Calls",
      value: organizationDetail?.data?.statistics?.total_calls || 0,
      icon: PhoneCall,
    },
    {
      title: "Total Minutes",
      value: organizationDetail?.data?.statistics?.total_minutes || 0,
      icon: Timer,
    },
    {
      title: "Avg. Min / Call",
      value:
        organizationDetail?.data?.statistics?.average_minutes_per_call || 0,
      icon: TrendingUp,
    },
  ];

  return (
    <>
      <div className="h-full overflow-y-auto">
        {/* ---- Page Header ---- */}
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Workspaces</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Manage and navigate your workspaces
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <EntitySearchInput
              items={allWorkspaces}
              onSelect={(workspace) => {
                localStorage.setItem("workspace", workspace._id);
                navigate(routes.wk.index);
              }}
              placeholder="Search workspaces…"
            />
            <WalletButton
              userRole={userRole}
              subscription={subscription}
              navigateWallet={navigateWallet}
            />
            <CreateSubscription
              userRole={userRole}
              onPayment={onPayment}
              isLoading={paymentLoading}
              subscription={subscription}
            />
            <CreateWorkspace
              userRole={userRole}
              onClick={() => setIsOpen(true)}
              subscription={subscription}
            />
          </div>
        </div>

        {/* ---- Stats Section ---- */}
        {!isLoading && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.title}
                  className="bg-card rounded-xl p-5 flex items-center gap-4 border border-border"
                >
                  <div className="bg-primary/10 rounded-lg p-3 flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-card-foreground">
                      {stat.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ---- Loading skeletons ---- */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-3 md:pb-6 lg:pb-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* ---- Empty state ---- */}
        {isEmpty && (
          <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
            <div className="bg-primary/10 rounded-2xl p-5">
              <Layers className="w-10 h-10 text-primary" />
            </div>
            <div>
              <p className="text-base font-semibold text-foreground">
                No workspaces yet
              </p>
              <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
                Create your first workspace to start managing voice assistants
                and campaigns.
              </p>
            </div>
            <CreateWorkspace
              userRole={userRole}
              onClick={() => setIsOpen(true)}
              subscription={subscription}
            />
          </div>
        )}

        {/* ---- Active workspaces ---- */}
        {!isLoading && activeWorkspaces.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-3 md:pb-6 lg:pb-8">
            {activeWorkspaces.map((item) => (
              <WorkspaceCard
                userRole={userRole}
                key={item?._id || item?.slug}
                item={item}
                onVisit={onVisit}
                onDelete={onDelete}
                onArchiveToggle={handleArchiveToggle}
              />
            ))}
          </div>
        )}

        {/* ---- Archived workspaces ---- */}
        {!isLoading && archivedWorkspaces.length > 0 && (
          <div className="mt-4 mb-8">
            <button
              onClick={() => setShowArchived((v) => !v)}
              className="flex items-center gap-2 mb-4 w-full group"
            >
              <Archive className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Archived ({archivedWorkspaces.length})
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
                {archivedWorkspaces.map((item) => (
                  <WorkspaceCard
                    userRole={userRole}
                    key={item?._id || item?.slug}
                    item={item}
                    onVisit={onVisit}
                    onDelete={onDelete}
                    onArchiveToggle={handleArchiveToggle}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {isOpen && (
        <WorkspaceOnboardingModal open={isOpen} handleClose={handleClose} />
      )}

      {isDelete && (
        <DeleteWorkspaceModal
          open={isDelete}
          setOpen={handleCloseDelete}
          workspace={deleteWorkspace}
        />
      )}

      {archiveOpen && (
        <ArchiveToggleModal
          open={archiveOpen}
          setOpen={setArchiveOpen}
          item={archiveItem}
          type="workspace"
          onSuccess={() => dispatch(getWorkspaceListAPI())}
        />
      )}
    </>
  );
};

const WorkspaceCard = ({
  item,
  onDelete,
  onVisit,
  userRole,
  onArchiveToggle,
}) => {
  const canShow = WORKSPACE_CARD_PERMISSION.includes(userRole);
  const [menuOpen, setMenuOpen] = useState(false);
  const isArchived = Boolean(item?.archivedAt);
  const avatarStyle = getAvatarStyle(item.name);
  const initials = getInitials(item.name);

  return (
    <div
      className="relative p-5 rounded-xl text-card-foreground bg-card border border-border transition-all duration-200 hover:border-primary/30 hover:shadow-md cursor-pointer group"
      onClick={(event) => onVisit(event, item)}
    >
      {isArchived && (
        <div
          className="absolute inset-0 rounded-xl pointer-events-none opacity-15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 10px, currentColor 10px, currentColor 12px)",
          }}
        />
      )}

      {/* Header */}
      <div className="flex justify-between items-start gap-2 mb-4">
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
            <div className="flex items-center text-xs text-muted-foreground gap-1 mt-0.5">
              <CalendarIcon className="w-3 h-3 flex-shrink-0" />
              <span>{formatDate(item?.createdAt)}</span>
            </div>
          </div>
        </div>

        {canShow && (
          <div
            className="flex items-center flex-shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 opacity-60 group-hover:opacity-100 transition-opacity"
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent>
                <DropdownMenuItem
                  className="cursor-pointer"
                  onSelect={() => {
                    setMenuOpen(false);
                    onArchiveToggle(item);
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

                <DropdownMenuItem
                  className="text-destructive focus:text-destructive cursor-pointer"
                  onSelect={(e) => {
                    setMenuOpen(false);
                    onDelete(e, item);
                  }}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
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
        className="w-full gap-2"
        onClick={(event) => onVisit(event, item)}
      >
        Open Workspace
        <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

const CreateSubscription = ({
  subscription,
  onPayment,
  isLoading,
  userRole,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (WORKSPACE_CARD_PERMISSION.includes(userRole) && !subscription?.active) {
    return (
      <>
        <Button
          disabled={isLoading}
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2"
        >
          <CreditCard size={16} />
          Purchase Subscription
        </Button>

        {isModalOpen && (
          <PurchaseSubscriptionModal
            isOpen={isModalOpen}
            isLoading={isLoading}
            onClose={() => setIsModalOpen(false)}
            onPayment={onPayment}
          />
        )}
      </>
    );
  }

  return null;
};

const CreateWorkspace = ({ subscription, onClick, userRole }) => {
  const canCreate =
    WORKSPACE_CARD_PERMISSION.includes(userRole) && subscription?.active;

  if (canCreate) {
    return (
      <Button className="flex items-center gap-2" onClick={onClick}>
        <Plus className="h-4 w-4" />
        New Workspace
      </Button>
    );
  }

  return null;
};

const WalletButton = ({ userRole, subscription, navigateWallet }) => {
  const isSubscribed =
    WORKSPACE_CARD_PERMISSION.includes(userRole) && subscription?.active;

  if (isSubscribed) {
    return (
      <Button
        variant="outline"
        onClick={navigateWallet}
        className="flex items-center gap-2"
      >
        <Wallet className="h-4 w-4" />
        Wallet
      </Button>
    );
  }

  return null;
};

export default WorkspacePage;
