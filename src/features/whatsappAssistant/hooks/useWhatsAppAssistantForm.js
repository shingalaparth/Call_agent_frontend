import { routes } from "@/app/routes/paths";
import {
  createWhatsappAssistantAPI,
  fetchWhatsappAssistantListAPI,
  updateWhatsappAssistantAPI,
} from "@/features/whatsappAssistant/store/whatsappAssistantSlice";
import {
  createWhatsappAssistantSchema,
  sectionCompletion,
  updateWhatsappAssistantSchema,
} from "@/features/whatsappAssistant/utils/whatsappAssistantValidation";
import { fetchWhatsappNumbersAPI } from "@/features/whatsappNumbers/store/whatsappNumbersSlice";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

const defaultValues = {
  name: "",
  phoneNumber: "",
  prompt: "",
  stage_flow: [],
  tools: [],
  toolPayload: {},
};

// Build form values from raw API response
const buildValuesFromData = (data) => ({
  name: String(data.name || ""),
  phoneNumber: String(data.phoneNumber?._id || data.phoneNumber || ""),
  prompt: String(data.prompt || ""),
  stage_flow: data.stageFlow || data.stage_flow || [],
  tools: data.tools || [],
  toolPayload: data.toolPayload || {},
});

/**
 * rawApiData — passed in from the page (read from Redux).
 * The hook itself never fetches; the page owns that.
 */
export const useWhatsAppAssistantForm = (rawApiData, allowNavigationRef) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const { whatsappNumberList } = useSelector((s) => s.whatsappNumbers);
  const connectedNumbers = useMemo(
    () =>
      (whatsappNumberList.data || []).filter(
        (n) => n.status?.toUpperCase() === "CONNECTED",
      ),
    [whatsappNumberList.data],
  );

  useEffect(() => {
    if (!isEditMode) dispatch(fetchWhatsappNumbersAPI());
  }, [isEditMode, dispatch]);

  const [loading, setLoading] = useState(false);
  const [openSections, setOpenSections] = useState({
    basic: !isEditMode,
    config: !isEditMode,
    prompt: isEditMode,
    stages: false,
    tools: false,
  });

  // Derive form values from rawApiData via useMemo — same pattern as useUpdateVoiceAssistantForm
  const values = useMemo(
    () => (rawApiData ? buildValuesFromData(rawApiData) : null),
    [rawApiData],
  );

  const { setValue, watch, getValues, reset, formState: { isDirty } } = useForm({
    defaultValues,
    values: values ?? undefined,
  });

  const formData = watch();

  // ── Generic field setter
  const handleFormChange = useCallback(
    (field, value) => setValue(field, value, { shouldDirty: true }),
    [setValue],
  );

  // ── Section toggle
  const toggleSection = useCallback(
    (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] })),
    [],
  );

  // ── Stage flow helpers
  const addStage = useCallback(() => {
    const current = getValues("stage_flow") || [];
    setValue("stage_flow", [...current, { stage: "", goal: "" }], { shouldDirty: true });
  }, [getValues, setValue]);

  const insertStageAfter = useCallback(
    (index) => {
      const current = [...(getValues("stage_flow") || [])];
      current.splice(index + 1, 0, { stage: "", goal: "" });
      setValue("stage_flow", current, { shouldDirty: true });
    },
    [getValues, setValue],
  );

  const removeStage = useCallback(
    (index) => {
      const current = getValues("stage_flow") || [];
      setValue(
        "stage_flow",
        current.filter((_, i) => i !== index),
        { shouldDirty: true },
      );
    },
    [getValues, setValue],
  );

  const updateStage = useCallback(
    (index, field, value) => {
      const current = [...(getValues("stage_flow") || [])];
      current[index] = { ...current[index], [field]: value };
      setValue("stage_flow", current, { shouldDirty: true });
    },
    [getValues, setValue],
  );

  // ── Build payloads
  const buildCreatePayload = useCallback(() => {
    const data = getValues();
    return {
      name: data.name.trim(),
      phoneNumber: data.phoneNumber,
      prompt: data.prompt?.trim() || "",
      stageFlow: data.stage_flow || [],
      tools: data.tools || [],
      toolPayload: data.toolPayload || {},
    };
  }, [getValues]);

  const buildUpdatePayload = useCallback(() => {
    const data = getValues();
    return {
      prompt: data.prompt?.trim() || "",
      stageFlow: data.stage_flow || [],
      tools: data.tools || [],
      toolPayload: data.toolPayload || {},
    };
  }, [getValues]);

  // ── Validate and submit
  const handleSubmit = useCallback(
    async (e) => {
      e?.preventDefault();
      const data = getValues();

      const schema = isEditMode
        ? updateWhatsappAssistantSchema
        : createWhatsappAssistantSchema;

      const result = schema.safeParse(data);
      if (!result.success) {
        toast.error(
          result.error.issues[0]?.message ||
            "Please fill in all required fields",
        );
        return;
      }

      setLoading(true);
      try {
        if (isEditMode) {
          await dispatch(updateWhatsappAssistantAPI(id, buildUpdatePayload()));
        } else {
          await dispatch(createWhatsappAssistantAPI(buildCreatePayload()));
        }
        await dispatch(
          fetchWhatsappAssistantListAPI({ select: { phoneNumber: 1 } }),
        );
        reset(getValues());
        allowNavigationRef?.current?.();
        navigate(routes.wk.whatsappAssistant.index);
      } catch (err) {
        const detail =
          err?.response?.data?.detail || err?.response?.data?.message;
        let errorMsg = `Failed to ${
          isEditMode ? "update" : "create"
        } assistant`;
        if (typeof detail === "string") errorMsg = detail;
        else if (Array.isArray(detail))
          errorMsg = detail.map((e) => e.msg || "Validation error").join(", ");
        toast.error(errorMsg);
      } finally {
        setLoading(false);
      }
    },
    [
      isEditMode,
      id,
      dispatch,
      navigate,
      getValues,
      reset,
      allowNavigationRef,
      buildCreatePayload,
      buildUpdatePayload,
    ],
  );

  // ── Section completion checks
  const isBasicComplete = sectionCompletion.basic(formData);
  const isConfigComplete = sectionCompletion.config(formData);
  const isPromptComplete = sectionCompletion.prompt(formData);
  const isStagesComplete = sectionCompletion.stages(formData);

  return {
    isEditMode,
    loading,
    isDirty,
    formData,
    openSections,
    toggleSection,
    isBasicComplete,
    isConfigComplete,
    isPromptComplete,
    isStagesComplete,
    handleFormChange,
    handleSubmit,
    addStage,
    insertStageAfter,
    removeStage,
    updateStage,
    connectedNumbers,
    numbersLoading: whatsappNumberList.loading,
  };
};
