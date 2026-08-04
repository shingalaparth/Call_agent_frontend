import {
  fetchServersApi,
  serverConfigApi,
} from "@/features/integrations/store/integrationSlice";
import { clickToConnectIntegrations } from "@/features/integrations/utils/constants";
import { workspaceDetailApi } from "@/features/workspace/store/workspaceSlice";
import InputField from "@/shared/components/InputField";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { FiLoader } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

const IntegrationModal = ({
  serverDetails,
  selectedServer,
  isOpen,
  onClose,
}) => {
  const dispatch = useDispatch();
  const { serverConfig } = useSelector((state) => state.integration);

  const configFields = serverDetails?.integrationDetails?.configFields || [];

  const userCredentials = serverDetails?.userCredential?.credentials || {};

  const getInitialFormData = () => {
    const initialData = {};
    configFields.forEach((field) => {
      initialData[field.name] = userCredentials[field.name] || "";
    });
    return initialData;
  };

  const [formData, setFormData] = useState(getInitialFormData);
  const [errors, setErrors] = useState({});

  const resetForm = () => {
    setFormData(getInitialFormData());
    setErrors({});
  };

  const handleFieldChange = (fieldName, value) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
    if (errors[fieldName]) {
      setErrors((prev) => ({ ...prev, [fieldName]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    configFields.forEach((field) => {
      if (field.required && !formData[field.name]?.trim()) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    const credentials = { ...formData };

    try {
      const res = await dispatch(
        serverConfigApi(selectedServer._id, { credentials }),
      );
      if (res?.data?.status_code === 200) {
        dispatch(fetchServersApi());
        dispatch(workspaceDetailApi());
        onClose();
      }
    } catch (error) {
      console.error("Error saving integration:", error);
      onClose();
    } finally {
      resetForm();
    }
  };

  useEffect(() => {
    if (isOpen && serverDetails) {
      setFormData(getInitialFormData());
      setErrors({});
    }
  }, [isOpen, serverDetails]);

  const isLoading = serverConfig?.loading;

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(val) => {
        if (!val) {
          resetForm();
          onClose();
        }
      }}
    >
      <DialogContent
        className="w-[95vw] !max-w-2xl mx-auto bg-card backdrop-blur-sm border border-border text-foreground max-h-[90vh] overflow-y-auto"
        showCloseButton={false}
      >
        <DialogHeader className="relative">
          <DialogTitle className="text-foreground text-xl sm:text-2xl pr-10">
            Integrate {selectedServer?.name}
          </DialogTitle>
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="absolute top-0 right-0 h-8 w-8 !bg-none"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-4 sm:space-y-6 mt-4">
          {configFields.length > 0 ? (
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-foreground">
                Configuration Details
              </h4>
              <div className="grid md:grid-cols-1 gap-6">
                {configFields.map((field) => (
                  <InputField
                    key={field._id}
                    label={field.label}
                    type={field.type}
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                    value={formData[field.name] || ""}
                    onChange={(e) =>
                      handleFieldChange(field.name, e.target.value)
                    }
                    error={errors[field.name]}
                    required={field.required}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                {clickToConnectIntegrations.includes(selectedServer?.slug) ? (
                  <span className="text-foreground font-medium">
                    Click on Connect to integrate this service.
                  </span>
                ) : (
                  "No configuration fields available"
                )}
              </p>
            </div>
          )}
        </div>

        <DialogFooter className="pt-4 flex flex-col md:flex-row gap-2">
          <Button
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="w-full sm:w-auto order-2 sm:order-1 bg-secondary border border-border text-secondary-foreground hover:bg-secondary/80 text-sm sm:text-base"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            onClick={handleSave}
            disabled={isLoading}
            className="w-full sm:w-auto order-1 sm:order-2 bg-primary border border-border text-primary-foreground hover:bg-primary/90 text-sm sm:text-base"
          >
            {isLoading && <FiLoader className="animate-spin" size={20} />}
            Connect
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default IntegrationModal;
