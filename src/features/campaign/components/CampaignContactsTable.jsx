import { DEFAULT_PAGE_SIZE_OPTIONS } from "@/constants/pagination";
import PaginationControls from "@/features/callLogs/components/PaginationControls";
import AbortContactDialog from "@/features/campaign/components/AbortContactDialog";
import {
  campaignContactsApi,
  fetchCampaignDetail,
} from "@/features/campaign/store/campaignSlice";
import getCampaignColumns from "@/features/campaign/table/campaignColumns";
import SearchPhoneNumber from "@/shared/components/SearchPhoneNumber";
import Table from "@/shared/components/Table";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Card } from "@/shared/ui/card";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const CampaignContactsTable = ({ refreshTrigger }) => {
  const dispatch = useDispatch();
  const { campaignId } = useParams();

  const { campaignContactsData } = useSelector((state) => state.campaign);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [abortTarget, setAbortTarget] = useState(null);

  const debouncedSearch = useDebounce(searchQuery, 500);

  const fetchContacts = useCallback(() => {
    if (!campaignId) return;
    dispatch(
      campaignContactsApi({
        campaign_id: campaignId,
        page: currentPage,
        limit: itemsPerPage,
        ...(debouncedSearch ? { search: debouncedSearch } : {}),
      }),
    );
  }, [campaignId, currentPage, itemsPerPage, debouncedSearch, dispatch]);

  // Memoize column definitions; only recreate when the abort handler identity changes
  const columns = useMemo(
    () => getCampaignColumns({ onAbort: setAbortTarget }),
    [],
  );

  // Consolidated fetch logic - handles both mount and refresh trigger
  useEffect(() => {
    fetchContacts();
  }, [fetchContacts, refreshTrigger]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  // Memoized handlers to prevent unnecessary re-renders
  const handlePageChange = useCallback((newPage) => {
    setCurrentPage(newPage);
  }, []);

  const handleItemsPerPageChange = useCallback((val) => {
    setItemsPerPage(Number(val));
    setCurrentPage(1);
  }, []);

  const handleAborted = useCallback(async () => {
    fetchContacts();
    if (campaignId) {
      dispatch(fetchCampaignDetail(campaignId));
    }
  }, [fetchContacts, campaignId, dispatch]);

  const total = campaignContactsData?.data?.totalResults || 0;

  return (
    <Card className="p-0 gap-0">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">
            Campaign Contacts
          </span>
          <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-medium">
            {total}
          </span>
        </div>
        <SearchPhoneNumber value={searchQuery} onChange={setSearchQuery} />
      </div>
      <Table
        data={campaignContactsData?.data?.results}
        loading={campaignContactsData?.loading}
        columns={columns}
        emptyMessage="No contacts found"
      />
      <div className="px-5 py-3">
        <PaginationControls
          currentPage={currentPage}
          totalPages={campaignContactsData?.data?.totalPages || 1}
          totalItems={total}
          itemsPerPage={itemsPerPage}
          itemsPerPageOptions={DEFAULT_PAGE_SIZE_OPTIONS}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
        />
      </div>
      <AbortContactDialog
        open={!!abortTarget}
        setOpen={(isOpen) => !isOpen && setAbortTarget(null)}
        contact={abortTarget}
        onAborted={handleAborted}
      />
    </Card>
  );
};

export default CampaignContactsTable;
