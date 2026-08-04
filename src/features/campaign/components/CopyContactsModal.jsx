import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import {
  addPhoneNumbersToCampaign,
  getCampaignListApi,
} from "@/features/campaign/store/campaignSlice";
import { Loader, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import toast from "react-hot-toast";

const CopyContactsModal = ({
  isopen,
  onClose,
  fromCampaignId,
  filter = {},
}) => {
  const dispatch = useDispatch();
  const { campaignList, addPhoneNumbers } = useSelector(
    (state) => state.campaign
  );

  const [selectedCampaign, setSelectedCampaign] = useState("");

  useEffect(() => {
    if (!isopen) return;
    setSelectedCampaign("");
    dispatch(getCampaignListApi());
  }, [dispatch, isopen]);

  const handleSave = async () => {
    if (!selectedCampaign) {
      toast.error("Please select a campaign");
      return;
    }

    const payload = {
      toCampaign: selectedCampaign,
      fromCampaign: fromCampaignId,
      ...filter,
    };

    const res = await dispatch(addPhoneNumbersToCampaign(payload));

    if (res?.status === 200) {
      setSelectedCampaign("");
      onClose();
    }
  };

  const isLoading = addPhoneNumbers.loading;

  return (
    <Dialog open={isopen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-foreground">Select Campaign</DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8 rounded-full hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        {/* ✅ Campaign Selector */}
        <div className="py-4">
          <Select value={selectedCampaign} onValueChange={setSelectedCampaign}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a campaign" />
            </SelectTrigger>
            <SelectContent>
              {campaignList?.data
                ?.filter((camp) => camp?._id !== fromCampaignId)
                .map((camp) => (
                  <SelectItem key={camp?._id} value={camp?._id}>
                    {camp?.campaign_name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!selectedCampaign || isLoading}
          >
            {isLoading ? (
              <>
                <Loader className="animate-spin mr-2" size={20} />
                Saving...
              </>
            ) : (
              "Save"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CopyContactsModal;
