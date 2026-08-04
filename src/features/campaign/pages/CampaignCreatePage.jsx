import CampaignSetup from "@/features/campaign/components/CampaignSetup";
import CsvPreview from "@/features/campaign/components/CsvPreview";
import UnsavedChangesModal from "@/shared/components/UnsavedChangesModal";
import { useUnsavedChanges } from "@/shared/hooks/useUnsavedChanges";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchCampaignDetail } from "@/features/campaign/store/campaignSlice";

const CreateCampaignPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const isEdit = searchParams.get("edit") === "true";
  const campaignId = searchParams.get("id");

  const { campaignDetailData } = useSelector((state) => state.campaign);

  const [csvFile, setCsvFile] = useState(null);
  const [users, setUsers] = useState([]);
  const [errorRows, setErrorRows] = useState([]);
  const [csvHeaders, setCsvHeaders] = useState([]);
  const [missingFieldRows, setMissingFieldRows] = useState([]);
  const [countryCode, setCountryCode] = useState("+91");
  const [isDirty, setIsDirty] = useState(false);

  const { blocker, allowNavigation } = useUnsavedChanges(isDirty);

  useEffect(() => {
    if (isEdit && campaignId) {
      dispatch(fetchCampaignDetail(campaignId));
    }
  }, [dispatch, isEdit, campaignId]);

  return (
    <div className="h-full overflow-y-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
      <CampaignSetup
        csvFile={csvFile}
        setCsvFile={setCsvFile}
        users={users}
        setUsers={setUsers}
        errorRows={errorRows}
        setErrorRows={setErrorRows}
        setCsvHeaders={setCsvHeaders}
        missingFieldRows={missingFieldRows}
        setMissingFieldRows={setMissingFieldRows}
        onDialCodeChange={setCountryCode}
        isEdit={isEdit}
        campaignData={isEdit ? campaignDetailData?.data : null}
        onDirtyChange={setIsDirty}
        onAllowNavigation={allowNavigation}
      />

      <CsvPreview
        users={users}
        errorRows={errorRows}
        csvFile={csvFile}
        countryCode={countryCode}
        csvHeaders={csvHeaders}
        missingFieldRows={missingFieldRows}
      />

      <UnsavedChangesModal
        open={blocker.state === "blocked"}
        onLeave={blocker.proceed}
        onStay={blocker.reset}
      />
    </div>
  );
};

export default CreateCampaignPage;
