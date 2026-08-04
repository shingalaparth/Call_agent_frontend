import { updateWhatsappNumberProfileAPI } from "@/features/whatsappNumbers/store/whatsappNumbersSlice";
import { profileSchema } from "@/features/whatsappNumbers/utils/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";

const defaultValues = {
  about: "",
  address: "",
  description: "",
  email: "",
  vertical: "",
  websitesRaw: "",
};

export const useWhatsAppNumberProfileForm = ({ onSuccess } = {}) => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues,
    resolver: zodResolver(profileSchema),
    mode: "onBlur",
  });

  const formData = watch();

  // True only if at least one field has a non-empty value
  const hasAnyValue = Object.entries(formData).some(([, v]) =>
    typeof v === "string" ? v.trim().length > 0 : false,
  );

  const populateForm = useCallback(
    (profileInfo = {}) => {
      reset({
        about: profileInfo.about || "",
        address: profileInfo.address || "",
        description: profileInfo.description || "",
        email: profileInfo.email || "",
        vertical: profileInfo.vertical || "",
        websitesRaw: (profileInfo.websites || []).join("\n"),
      });
    },
    [reset],
  );

  const onSubmit = useCallback(
    async (id, data) => {
      const websites = data.websitesRaw
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {};
      if (data.about.trim()) payload.about = data.about.trim();
      if (data.address.trim()) payload.address = data.address.trim();
      if (data.description.trim()) payload.description = data.description.trim();
      if (data.email.trim()) payload.email = data.email.trim();
      if (data.vertical.trim()) payload.vertical = data.vertical.trim();
      if (websites.length) payload.websites = websites;

      await dispatch(updateWhatsappNumberProfileAPI(id, payload));
      onSuccess?.();
    },
    [dispatch, onSuccess],
  );

  return {
    register,
    handleSubmit,
    reset,
    errors,
    isSubmitting,
    formData,
    hasAnyValue,
    populateForm,
    onSubmit,
  };
};
