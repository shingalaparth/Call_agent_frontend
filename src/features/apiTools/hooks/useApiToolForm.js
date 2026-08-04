import {
  createApiToolApi,
  updateApiToolApi,
} from "@/features/apiTools/store/apiToolsSlice";
import { fromTool } from "@/features/apiTools/utils/apiToolHelpers";
import { apiToolSchema } from "@/features/apiTools/utils/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

const DEFAULT_VALUES = {
  name: "",
  description: "",
  method: "post",
  url: "",
};

export const useApiToolForm = ({ tool, onSuccess } = {}) => {
  const dispatch = useDispatch();
  const isEdit = !!tool;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    defaultValues: tool ? fromTool(tool) : DEFAULT_VALUES,
    resolver: zodResolver(apiToolSchema),
    mode: "onBlur",
  });

  const populate = useCallback(
    (t) => reset(t ? fromTool(t) : DEFAULT_VALUES),
    [reset],
  );

  const onSubmit = useCallback(
    async (formValues, { headers, parameters }) => {
      const cleanHeaders = headers.filter((h) => h.key?.trim());

      const paramNames = parameters.map((p) => p.name?.trim()).filter(Boolean);
      const hasEmptyName = parameters.some((p) => !p.name?.trim());
      const hasDuplicates = paramNames.length !== new Set(paramNames).size;

      if (hasEmptyName || hasDuplicates) {
        toast.error(
          hasDuplicates
            ? "Parameter names must be unique"
            : "All parameters must have a name.",
        );
        return { validationError: true };
      }

      const castValue = (val, type) => {
        if (val === "" || val === undefined || val === null) return undefined;
        if (type === "number") return Number(val);
        if (type === "boolean") return val === "true";
        return val;
      };

      const properties = parameters.map(
        ({ name, type, description, value, enum: en }) => {
          const p = { name, type, description };
          const casted = castValue(value, type);
          if (casted !== undefined) p.value = casted;
          if (en?.filter(Boolean).length) p.enum = en.filter(Boolean);
          return p;
        },
      );
      const required = parameters.filter((p) => p.required).map((p) => p.name);

      const payload = {
        name: formValues.name,
        description: formValues.description,
        url: formValues.url,
        method: formValues.method,
        headers: cleanHeaders,
        parameters: { required, properties },
      };

      const res = isEdit
        ? await dispatch(updateApiToolApi(tool._id, payload))
        : await dispatch(createApiToolApi(payload));

      if (res?.conflict) {
        return { conflict: true };
      }

      if (res?.status === 200 || res?.status === 201) {
        toast.success(isEdit ? "Tool updated" : "Tool created");
        onSuccess?.();
      }

      return res;
    },
    [dispatch, isEdit, tool, onSuccess],
  );

  return {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    errors,
    isSubmitting,
    isDirty,
    populate,
    onSubmit,
  };
};
