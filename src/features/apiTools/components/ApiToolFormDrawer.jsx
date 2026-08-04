import HeadersEditor from "@/features/apiTools/components/HeadersEditor";
import ParametersEditor from "@/features/apiTools/components/ParametersEditor";
import { useApiToolForm } from "@/features/apiTools/hooks/useApiToolForm";
import { fromToolExtras } from "@/features/apiTools/utils/apiToolHelpers";
import { HTTP_METHODS } from "@/features/apiTools/utils/constants";
import { Button } from "@/shared/ui/button";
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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/shared/ui/sheet";
import { Textarea } from "@/shared/ui/textarea";
import UnsavedChangesModal from "@/shared/components/UnsavedChangesModal";
import { Info } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const EMPTY_HEADERS = [];
const EMPTY_PARAMS = [];

const ApiToolFormDrawer = ({ open, tool, onClose, onSuccess }) => {
  const isEdit = !!tool;

  const [headers, setHeaders] = useState(EMPTY_HEADERS);
  const [parameters, setParameters] = useState(EMPTY_PARAMS);
  const [nameConflict, setNameConflict] = useState(false);

  const initialExtrasRef = useRef({ headers: EMPTY_HEADERS, parameters: EMPTY_PARAMS });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    errors,
    isSubmitting,
    isDirty,
    populate,
    onSubmit,
  } = useApiToolForm({ tool, onSuccess });

  const [showUnsavedModal, setShowUnsavedModal] = useState(false);

  const extrasChanged =
    JSON.stringify(headers) !== JSON.stringify(initialExtrasRef.current.headers) ||
    JSON.stringify(parameters) !== JSON.stringify(initialExtrasRef.current.parameters);

  const hasUnsaved = isDirty || extrasChanged;

  useEffect(() => {
    if (!hasUnsaved || !open) return;
    const handler = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [hasUnsaved, open]);

  const handleClose = () => {
    if (hasUnsaved) {
      setShowUnsavedModal(true);
    } else {
      onClose();
    }
  };

  const confirmLeave = () => {
    setShowUnsavedModal(false);
    onClose();
  };

  const cancelLeave = () => setShowUnsavedModal(false);

  useEffect(() => {
    if (open) {
      populate(tool);
      const extras = tool
        ? fromToolExtras(tool)
        : { headers: EMPTY_HEADERS, parameters: EMPTY_PARAMS };
      setHeaders(extras.headers);
      setParameters(extras.parameters);
      initialExtrasRef.current = extras;
      setNameConflict(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, tool]);

  const method = watch("method");

  const handleSave = handleSubmit(async (formValues) => {
    setNameConflict(false);
    const res = await onSubmit(formValues, { headers, parameters });
    if (res?.conflict) {
      setNameConflict(true);
    }
  });

  return (
    <>
    <Sheet open={open} onOpenChange={(v) => !v && handleClose()}>
      <SheetContent className="w-[520px] sm:max-w-[520px] flex flex-col p-0 gap-0">
        <SheetHeader className="px-6 py-5 border-b border-border">
          <SheetTitle>{isEdit ? "Edit Tool" : "Create Tool"}</SheetTitle>
          <p className="text-sm text-muted-foreground">
            Define an API endpoint your voice assistant can call during a
            conversation
          </p>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Basic Info
            </p>
            <Separator />

            <div className="space-y-1.5">
              <Label htmlFor="tool-name">
                Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="tool-name"
                placeholder="e.g. Create Lead"
                {...register("name")}
              />
              {nameConflict && (
                <p className="text-xs text-destructive">
                  A tool with a similar name already exists
                </p>
              )}
              {errors.name && !nameConflict && (
                <p className="text-xs text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="tool-desc">
                Description <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="tool-desc"
                rows={3}
                placeholder="e.g. Call this when the caller wants to sign up or submit their contact info."
                className="resize-none"
                {...register("description")}
              />
              {errors.description && (
                <p className="text-xs text-destructive">
                  {errors.description.message}
                </p>
              )}
              <div className="flex gap-2 rounded-lg border border-yellow-500/25 bg-yellow-500/8 p-2.5">
                <Info className="w-3.5 h-3.5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-yellow-700 dark:text-yellow-500 leading-relaxed">
                  The AI reads this to decide when to call your tool. Be
                  specific about the trigger condition.
                </p>
              </div>
            </div>
          </div>

          {/* Request */}
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Request
            </p>
            <Separator />

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label>
                  Method <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={method}
                  onValueChange={(v) =>
                    setValue("method", v, { shouldValidate: true, shouldDirty: true })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Method" />
                  </SelectTrigger>
                  <SelectContent>
                    {HTTP_METHODS.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m.toUpperCase()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.method && (
                  <p className="text-xs text-destructive">
                    {errors.method.message}
                  </p>
                )}
              </div>

              <div className="col-span-2 space-y-1.5">
                <Label>
                  URL <span className="text-destructive">*</span>
                </Label>
                <Input
                  placeholder="https://api.example.com/endpoint"
                  {...register("url")}
                />
                {errors.url && (
                  <p className="text-xs text-destructive">
                    {errors.url.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Headers */}
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Headers
            </p>
            <Separator />
            <HeadersEditor value={headers} onChange={setHeaders} />
          </div>

          {/* Parameters */}
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Parameters
            </p>
            <Separator />
            <ParametersEditor value={parameters} onChange={setParameters} />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border">
          <Button variant="outline" onClick={handleClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isSubmitting}>
            {isSubmitting
              ? "Saving..."
              : isEdit
              ? "Save Changes"
              : "Create Tool"}
          </Button>
        </div>
      </SheetContent>
    </Sheet>

    <UnsavedChangesModal
      open={showUnsavedModal}
      onStay={cancelLeave}
      onLeave={confirmLeave}
    />
    </>
  );
};

export default ApiToolFormDrawer;
