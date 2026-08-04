import { routes } from "@/app/routes/paths";
import PaginationControls from "@/features/callLogs/components/PaginationControls";
import DeleteCampaignModal from "@/features/campaign/components/DeleteCampaignModal";
import MissingFieldCsv from "@/features/campaign/components/MissingFieldCsv";
import { fetchCampaign } from "@/features/campaign/store/campaignSlice";
import {
  CAMPAIGN_STATUS,
  campaignStatusBadgeColor,
} from "@/features/campaign/utils/constants";
import { CampaignListFiltersModal } from "@/shared/components/filters/CampaignListFiltersModal";
import CardSkeleton from "@/shared/components/CardSkeleton";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { CAMPAIGN_PERMISSION } from "@/shared/constants/roles";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { formatDate } from "@/shared/utils/date";
import { getAvatarStyle, getInitials } from "@/shared/utils/cardHelpers";
import {
  ArrowRight,
  CalendarDays,
  Megaphone,
  MoreVertical,
  Phone,
  Plus,
  Search,
  Trash2,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

// ---------------------------------------------------------------------------
// Campaign Card Menu
// ---------------------------------------------------------------------------
const CampaignCardMenu = ({ campaign, onDelete }) => {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
        <Button variant="ghost" size="icon" className="h-7 w-7 flex-shrink-0">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-36"
        onClick={(e) => e.stopPropagation()}
      >
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(false);
            onDelete(campaign);
          }}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// ---------------------------------------------------------------------------
// Campaign Card
// ---------------------------------------------------------------------------
const CampaignCard = ({ campaign, onDelete, onView }) => {
  const avatarStyle = getAvatarStyle(campaign.campaign_name);
  const initials = getInitials(campaign.campaign_name);

  const statusClass =
    campaignStatusBadgeColor[campaign.status] ||
    "bg-slate-500/20 text-slate-500 border-slate-500/30";

  const isRunning = campaign.is_running;
  const isPlay = campaign.status === CAMPAIGN_STATUS.play;

  return (
    <div
      className="relative p-5 rounded-xl text-card-foreground bg-card border border-border transition-all duration-200 hover:border-primary/30 hover:shadow-md cursor-pointer flex flex-col"
      onClick={() => onView(campaign)}
    >
      {/* Header: avatar + name + menu */}
      <div className="flex items-start justify-between gap-2 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 border"
            style={avatarStyle}
          >
            {initials}
          </div>
          <div className="min-w-0">
            <ShowToolTip tooltipContent={campaign.campaign_name}>
              <p className="font-semibold text-base leading-tight truncate capitalize">
                {campaign.campaign_name}
              </p>
            </ShowToolTip>
            <span className="text-xs text-muted-foreground mt-0.5 truncate block">
              {campaign.assistant_id?.name || "No assistant"}
            </span>
          </div>
        </div>

        <CampaignCardMenu campaign={campaign} onDelete={onDelete} />
      </div>

      {/* Status + Running */}
      <div className="flex items-center gap-2 mb-4">
        <Badge className={`border text-xs ${statusClass}`}>
          {campaign.status || "draft"}
        </Badge>
        {isPlay && (
          <Badge
            className={`border text-xs ${
              isRunning
                ? "bg-green-500/20 text-green-500 border-green-500/30"
                : "bg-yellow-500/20 text-yellow-500 border-yellow-500/30"
            }`}
          >
            <Zap className="h-3 w-3 mr-1" />
            {isRunning ? "Running" : "Queued"}
          </Badge>
        )}
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-0 mb-5 rounded-lg border border-border overflow-hidden">
        <div className="flex items-center gap-2 flex-1 px-3 py-2.5 bg-primary/5">
          <Phone className="w-3 h-3 text-primary flex-shrink-0" />
          <span className="text-xs font-medium text-card-foreground">
            {campaign.phone_numbers_count ?? 0}
          </span>
          <span className="text-xs text-muted-foreground">contacts</span>
        </div>

        <div className="w-px self-stretch bg-border flex-shrink-0" />

        <div className="flex items-center gap-2 flex-1 px-3 py-2.5">
          <CalendarDays className="w-3 h-3 text-muted-foreground flex-shrink-0" />
          <span className="text-xs text-muted-foreground truncate">
            {formatDate(campaign.createdAt)}
          </span>
        </div>
      </div>

      {/* Primary CTA */}
      <Button
        variant="default"
        className="w-full gap-2 mt-auto"
        onClick={(e) => {
          e.stopPropagation();
          onView(campaign);
        }}
      >
        Open Campaign
        <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Default filters
// ---------------------------------------------------------------------------
const defaultFilters = { assistant: "" };

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
const CampaignListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [userRole, setUserRole] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const itemsPerPageOptions = [10, 25, 50, 100];

  const [filters, setFilters] = useState(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState(defaultFilters);
  const [searchQuery, setSearchQuery] = useState("");

  const { campaignData, missingRows } = useSelector((state) => state.campaign);
  const { loading, data, pagination } = campaignData;

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  useEffect(() => {
    const role = localStorage.getItem("role");
    setUserRole(role);
  }, []);

  const fetchData = useCallback(() => {
    dispatch(
      fetchCampaign({
        page: currentPage,
        limit: itemsPerPage,
        assistant: appliedFilters.assistant,
        search: debouncedSearchQuery,
      }),
    );
  }, [dispatch, currentPage, itemsPerPage, appliedFilters, debouncedSearchQuery]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleFilterChange = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  const handleApplyFilters = () => {
    setAppliedFilters(filters);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
    setCurrentPage(1);
  };

  const onView = (campaign) => navigate(routes.wk.campaign.get(campaign._id));

  const campaigns = data?.results ?? [];
  const isEmpty = !loading && campaigns.length === 0;

  return (
    <div className="h-full overflow-y-auto">
      {/* Page Header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Campaigns</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {pagination?.totalItems
              ? `${pagination.totalItems} campaign${pagination.totalItems !== 1 ? "s" : ""} found`
              : "Manage your outbound call campaigns"}
          </p>
        </div>

        {CAMPAIGN_PERMISSION.includes(userRole) && (
          <Button asChild className="flex-shrink-0 flex items-center gap-2">
            <Link to={routes.wk.campaign.create}>
              <Plus className="h-4 w-4" />
              New Campaign
            </Link>
          </Button>
        )}
      </div>

      {/* Search + Filter bar */}
      <div className="flex flex-col sm:flex-row items-center gap-2 mb-6">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search campaigns..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <CampaignListFiltersModal
          filters={filters}
          onFilterChange={handleFilterChange}
          onApplyFilters={handleApplyFilters}
          onClearFilters={handleClearFilters}
        />
      </div>

      {/* Loading skeletons */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} extraRows={1} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {isEmpty && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <div className="bg-primary/10 rounded-2xl p-5">
            <Megaphone className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">
              No campaigns yet
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
              Create your first campaign to start reaching contacts with your
              voice assistant.
            </p>
          </div>
          {CAMPAIGN_PERMISSION.includes(userRole) && (
            <Button asChild className="flex items-center gap-2 mt-2">
              <Link to={routes.wk.campaign.create}>
                <Plus className="h-4 w-4" />
                New Campaign
              </Link>
            </Button>
          )}
        </div>
      )}

      {/* Campaign grid */}
      {!loading && campaigns.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {campaigns.map((campaign) => (
              <CampaignCard
                key={campaign._id}
                campaign={campaign}
                onDelete={(c) => {
                  setSelectedCampaign(c);
                  setDeleteModalOpen(true);
                }}
                onView={onView}
              />
            ))}
          </div>

          <div className="mt-6">
            <PaginationControls
              currentPage={currentPage}
              totalPages={pagination?.totalPages || 1}
              totalItems={pagination?.totalItems || 0}
              itemsPerPage={itemsPerPage}
              itemsPerPageOptions={itemsPerPageOptions}
              onPageChange={(p) => setCurrentPage(p)}
              onItemsPerPageChange={(val) => {
                setItemsPerPage(Number(val));
                setCurrentPage(1);
              }}
            />
          </div>
        </>
      )}

      {/* Delete Modal */}
      {deleteModalOpen && (
        <DeleteCampaignModal
          open={deleteModalOpen}
          setOpen={setDeleteModalOpen}
          campaign={selectedCampaign}
          onDeleted={fetchData}
        />
      )}

      {/* Missing CSV Rows */}
      {!!missingRows?.length && (
        <MissingFieldCsv missingFieldRows={missingRows} onClose={() => {}} />
      )}
    </div>
  );
};

export default CampaignListPage;
