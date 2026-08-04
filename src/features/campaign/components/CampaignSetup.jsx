import { routes } from "@/app/routes/paths";
import { fetchVoiceAssistantListAPI } from "@/features/voiceAssistant/store/voiceAssistantSlice";
import {
  DIRECTION_TYPE,
  VARIANT_TYPE,
} from "@/features/voiceAssistant/utils/constants";
import AllowDuplicatesToggle from "@/features/campaign/components/AllowDuplicatesToggle";
import CampaignSettings from "@/features/campaign/components/CampaignSettings";
import CsvFileUpload from "@/features/campaign/components/CsvFileUpload";
import { getDefaultCampaignSettings } from "@/features/campaign/hooks/useCampaignForm";
import { useTimezone } from "@/features/campaign/hooks/useTimezone";
import {
  createCampaignApi,
  fetchAdditonalFields,
  setMissingRows,
  updateCampaign,
} from "@/features/campaign/store/campaignSlice";
import {
  campaignFormSchema,
  validateTimeSlots,
} from "@/features/campaign/utils/campaignValidation";
import { applyCountryCode } from "@/features/campaign/utils/phoneNumberUtils";
import { cn } from "@/lib/utils";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Separator } from "@/shared/ui/separator";
import toast from "@/shared/utils/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaDownload } from "react-icons/fa";
import { defaultCountries } from "react-international-phone";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const defaults = getDefaultCampaignSettings();

const getCountryFromDialCode = (dialCode) => {
  if (!dialCode) return "in";
  const cleanDialCode = dialCode.startsWith("+") ? dialCode.slice(1) : dialCode;
  const country = defaultCountries.find((c) => c[2] === cleanDialCode);
  return country ? country[1] : "in";
};

const CampaignSetup = ({
  csvFile,
  setCsvFile,
  users,
  setUsers,
  errorRows,
  setErrorRows,
  setCsvHeaders,
  missingFieldRows,
  setMissingFieldRows,
  onDialCodeChange,
  isEdit,
  campaignData,
  onDirtyChange,
  onAllowNavigation,
}) => {
  const dispatch = useDispatch();
  const { requiredAdditionalFields } = useSelector((state) => state.campaign);
  const { voiceAssistantList } = useSelector((state) => state.voiceAssistant);
  const { timezoneOffsets } = useTimezone();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isDirty: isFormDirty },
    reset,
  } = useForm({
    resolver: zodResolver(campaignFormSchema),
    defaultValues: defaults,
  });

  const formValues = watch();
  const [loading, setLoading] = useState(false);
  const [loadingAction, setLoadingAction] = useState(null);
  const selectedAssistantType = voiceAssistantList?.data?.find(
    (a) => a._id === formValues.selectedAssistant,
  )?.variant?.type;

  const isDirty = isFormDirty || !!csvFile || users.length > 0;

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  useEffect(() => {
    dispatch(
      fetchVoiceAssistantListAPI({
        select: {
          "variant.type": 1,
        },
        direction: DIRECTION_TYPE.outbound,
      }),
    );
  }, [dispatch]);

  useEffect(() => {
    if (isEdit && campaignData) {
      reset({
        campaignName: campaignData.campaign_name || defaults.campaignName,
        selectedAssistant:
          campaignData.assistant_id?._id || defaults.selectedAssistant,
        startDate: campaignData.start_date
          ? new Date(campaignData.start_date)
          : null,
        endDate: campaignData.end_date ? new Date(campaignData.end_date) : null,
        slots: campaignData.slots || defaults.slots,
        retryCount: campaignData.retry_count ?? defaults.retryCount,
        reAttemptPeriod:
          campaignData.re_attempt_period ?? defaults.reAttemptPeriod,
        maxConcurrentCalls:
          campaignData.max_concurrent_calls ?? defaults.maxConcurrentCalls,
        maximumCallDuration:
          campaignData.maximum_call_duration ?? defaults.maximumCallDuration,
        maxRescheduledCount:
          campaignData.maxRescheduledCount ?? defaults.maxRescheduledCount,
        allowDuplicateContacts:
          campaignData.allowDuplicateContacts ??
          defaults.allowDuplicateContacts,
        timezone: campaignData.timezone || defaults.timezone,
        country: getCountryFromDialCode(campaignData.countryCode),
        countryCode: campaignData.countryCode || defaults.countryCode,
      });
      if (onDialCodeChange) {
        onDialCodeChange(campaignData.countryCode || defaults.countryCode);
      }
    }
  }, [isEdit, campaignData, reset, onDialCodeChange]);

  useEffect(() => {
    if (
      formValues.selectedAssistant &&
      selectedAssistantType === VARIANT_TYPE.custom
    ) {
      dispatch(fetchAdditonalFields(formValues.selectedAssistant));
    }
  }, [formValues.selectedAssistant, selectedAssistantType, dispatch]);

  useEffect(() => {
    if (formValues.countryCode && !isEdit) {
      onDialCodeChange?.(formValues.countryCode);
    }
  }, [formValues.countryCode, isEdit, onDialCodeChange]);

  const getDynamicFields = () => {
    return (
      requiredAdditionalFields?.data
        ?.filter((field) => field.isRequired)
        .map((field) => field.name) || []
    );
  };

  const onSubmit = async (data, status) => {
    setLoadingAction(status);

    if (!isEdit && !data.selectedAssistant) {
      toast.error("Please select an assistant");
      setLoadingAction(null);
      return;
    }

    if (!data.startDate || !data.endDate) {
      toast.error("Please select both start and end dates");
      setLoadingAction(null);
      return;
    }

    if (errorRows.length > 0) {
      toast.error("Please fix the errors in the CSV file");
      setLoadingAction(null);
      return;
    }

    const slotsError = validateTimeSlots(data.slots);
    if (slotsError) {
      toast.error(slotsError);
      setLoadingAction(null);
      return;
    }

    setLoading(true);
    try {
      const validUsers = users.filter(
        (user) =>
          !missingFieldRows.some((row) => row.rowIndex === user.rowIndex),
      );

      const formattedUsers = validUsers
        .filter((user) => !!user.number)
        .map(({ number, variables }) => {
          const formattedNumber = applyCountryCode(number, data.countryCode);
          return {
            number: formattedNumber,
            variables: { ...variables, number: formattedNumber },
          };
        });

      const usersForApi = data.allowDuplicateContacts
        ? formattedUsers
        : formattedUsers.filter(
            (user, index, arr) =>
              arr.findIndex((u) => u.number === user.number) === index,
          );

      const selectedTimezone = timezoneOffsets.find(
        ({ timezone }) => timezone === data.timezone,
      );
      const timezoneOffset = selectedTimezone?.offset || "+05:30";

      const payload = {
        assistant_id: data.selectedAssistant,
        campaign_name: data.campaignName.trim(),
        users: usersForApi,
        start_date: format(data.startDate, "yyyy-MM-dd"),
        end_date: format(data.endDate, "yyyy-MM-dd"),
        slots: data.slots,
        retry_count: data.retryCount,
        max_concurrent_calls: data.maxConcurrentCalls,
        maxRescheduledCount: data.maxRescheduledCount,
        re_attempt_period: data.reAttemptPeriod,
        maximum_call_duration: data.maximumCallDuration,
        timezone:
          data.timezone ===
          "(UTC+5:30) Chennai, Kolkata, Mumbai, New Delhi (IST)"
            ? "Asia/Kolkata"
            : data.timezone,
        timezone_offset: timezoneOffset,
        allowDuplicateContacts: data.allowDuplicateContacts,
        countryCode: data.countryCode,
      };

      if (status === "play") payload.status = "play";

      let res;
      if (isEdit && campaignData?._id) {
        delete payload.assistant_id;
        delete payload.timezone;
        delete payload.timezone_offset;
        delete payload.countryCode;
        delete payload.status;
        res = await dispatch(
          updateCampaign({ campaignId: campaignData._id, payload }),
        );
      } else {
        res = await dispatch(createCampaignApi(payload));
      }

      if (res?.error) {
        throw new Error(res.error?.message || "Failed to submit campaign");
      }

      if (missingFieldRows.length > 0) {
        dispatch(setMissingRows(missingFieldRows));
      }

      reset();
      setCsvFile(null);
      setUsers([]);
      setErrorRows([]);
      onDirtyChange?.(false);
      onAllowNavigation?.();
      if (isEdit && campaignData?._id) {
        navigate(routes.wk.campaign.get(campaignData._id), { replace: true });
      } else {
        navigate(routes.wk.campaign.index, { replace: true });
      }
    } catch (err) {
      toast.error(err.message || "Failed to submit campaign");
    } finally {
      setLoadingAction(null);
      setLoading(false);
    }
  };

  const handleFormSubmit = (status) =>
    handleSubmit(
      (data) => onSubmit(data, status),
      (errors) => {
        if (errors.campaignName) return;
        const firstError = Object.values(errors)[0];
        if (firstError?.message) toast.error(firstError.message);
      },
    );

  const requiredFields = ["number", ...getDynamicFields()];
  const isSubmitDisabled =
    loading || voiceAssistantList?.loading || requiredAdditionalFields?.loading;

  return (
    <Card className="bg-card/10 backdrop-blur-sm border-border text-foreground h-full">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center gap-2 text-lg sm:text-xl">
          <FaDownload className="h-4 w-4 sm:h-5 sm:w-5" />
          Campaign Setup
        </CardTitle>
        <CardDescription className="text-muted-foreground text-sm sm:text-base">
          Configure your campaign details and upload contact data
        </CardDescription>
      </CardHeader>

      <CardContent className="px-4 sm:px-6">
        <form className="space-y-4 sm:space-y-6">
          <div className="space-y-4 sm:space-y-6 max-h-[calc(100vh-300px)] overflow-y-auto">
            <div className="space-y-2">
              <Label
                htmlFor="campaignName"
                className="text-foreground text-sm sm:text-base"
              >
                Campaign Name *
              </Label>
              <Input
                id="campaignName"
                {...register("campaignName", {
                  onChange: (e) => {
                    setValue("campaignName", e.target.value, {
                      shouldValidate: true,
                    });
                  },
                })}
                className={cn(
                  "bg-card/10 border-border text-foreground placeholder:text-muted-foreground focus:border-ring",
                  errors.campaignName && "border-red-500",
                )}
                placeholder="Enter campaign name"
              />
              {errors.campaignName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.campaignName.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="assistantSelect"
                className="text-foreground text-sm sm:text-base"
              >
                Select Assistant *
              </Label>
              <Select
                value={formValues.selectedAssistant}
                onValueChange={(value) =>
                  setValue("selectedAssistant", value, { shouldDirty: true })
                }
                disabled={
                  isEdit ||
                  voiceAssistantList?.loading ||
                  !voiceAssistantList?.data?.length
                }
              >
                <SelectTrigger className="w-full bg-card/10 border-border text-foreground focus:border-ring cursor-pointer">
                  <SelectValue
                    placeholder={
                      voiceAssistantList?.loading
                        ? "Loading assistants..."
                        : "Select an assistant"
                    }
                  />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border text-popover-foreground">
                  {voiceAssistantList?.data?.map((assistant) => (
                    <SelectItem
                      key={assistant._id}
                      value={assistant._id}
                      className="cursor-pointer"
                    >
                      {assistant.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {formValues.selectedAssistant &&
              selectedAssistantType === VARIANT_TYPE.custom && (
                <CsvFileUpload
                  campaignName={formValues.campaignName}
                  csvFile={csvFile}
                  setCsvFile={setCsvFile}
                  users={users}
                  setUsers={setUsers}
                  errorRows={errorRows}
                  setErrorRows={setErrorRows}
                  setCsvHeaders={setCsvHeaders}
                  requiredFields={requiredFields}
                  getDynamicFields={getDynamicFields}
                  setMissingFieldRows={setMissingFieldRows}
                />
              )}

            {formValues.selectedAssistant && (
              <AllowDuplicatesToggle
                checked={formValues.allowDuplicateContacts}
                onCheckedChange={(checked) =>
                  setValue("allowDuplicateContacts", checked, {
                    shouldDirty: true,
                  })
                }
              />
            )}

            <Separator className="bg-border" />

            <CampaignSettings
              campaignSettings={formValues}
              setCampaignSettings={(updater) => {
                const newSettings =
                  typeof updater === "function" ? updater(formValues) : updater;
                Object.entries(newSettings).forEach(([key, value]) =>
                  setValue(key, value, { shouldDirty: true }),
                );
              }}
              isEdit={isEdit}
            />
          </div>

          <Separator className="bg-border" />

          <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
            {isEdit ? (
              <Button
                type="submit"
                onClick={handleFormSubmit("save")}
                disabled={isSubmitDisabled || !!loadingAction}
                className="w-full sm:w-auto"
              >
                {loadingAction === "save" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving Changes...
                  </>
                ) : (
                  "Save Changes"
                )}
              </Button>
            ) : (
              <>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleFormSubmit("draft")}
                  disabled={isSubmitDisabled || !!loadingAction}
                  className="w-full sm:w-auto order-2 sm:order-1"
                >
                  {loadingAction === "draft" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving Draft...
                    </>
                  ) : (
                    "Save as Draft"
                  )}
                </Button>
                <Button
                  type="submit"
                  onClick={handleFormSubmit("play")}
                  disabled={isSubmitDisabled || !!loadingAction}
                  className="w-full sm:w-auto order-1 sm:order-2"
                >
                  {loadingAction === "play" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Starting Campaign...
                    </>
                  ) : (
                    "Start Campaign"
                  )}
                </Button>
              </>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default CampaignSetup;
