import { getCampaignListApi } from "@/features/campaign/store/campaignSlice";
import { Label } from "@/shared/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Megaphone } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const CampaignFilter = ({ filters, onFilterChange, label = "Campaign" }) => {
  const dispatch = useDispatch();

  const { campaignList } = useSelector((state) => state.campaign);

  const handleAssistantChange = (value) => {
    onFilterChange("campaign", value);
  };

  useEffect(() => {
    dispatch(getCampaignListApi());
  }, [dispatch]);

  return (
    <div className="space-y-2 w-full">
      <Label>{label}</Label>
      <div className="flex items-center gap-2 w-full">
        <Select
          value={filters.campaign || ""}
          onValueChange={handleAssistantChange}
        >
          <SelectTrigger
            id="campaign-filter"
            className="w-full cursor-pointer truncate"
          >
            <Megaphone className="h-4 w-4 text-muted-foreground shrink-0" />
            <div className="flex-1 text-left truncate">
              <SelectValue
                placeholder={
                  campaignList?.loading
                    ? "Loading campaign..."
                    : campaignList?.data?.length
                    ? "Select a campaign"
                    : "No campaign available"
                }
              />
            </div>
          </SelectTrigger>

          <SelectContent className="md:max-w-[200px]">
            {campaignList?.loading ? (
              <SelectItem disabled value="loading">
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-foreground"></div>
                  Loading...
                </div>
              </SelectItem>
            ) : campaignList?.data?.length ? (
              campaignList.data.map((campaign) => (
                <SelectItem key={campaign._id} value={campaign._id}>
                  {campaign.campaign_name}
                </SelectItem>
              ))
            ) : (
              <SelectItem disabled value="no-campaign">
                No campaign available
              </SelectItem>
            )}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default CampaignFilter;
