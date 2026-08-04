import WorkspaceOnboardingForm from "@/features/workspace/components/onboarding/WorkspaceOnboardingForm";
import ShopifyOnboardingForm from "@/features/workspace/components/onboarding/ShopifyOnboardingForm";
import TypeSelection from "@/features/workspace/components/onboarding/TypeSelection";
import { WORKSPACE_VARIANT } from "@/features/workspace/utils/constants";
import { Dialog, DialogContent } from "@/shared/ui/dialog";
import { useState } from "react";

const WorkspaceOnboardingModal = ({ open, handleClose, organizationId }) => {
  const [step, setStep] = useState("type-selection"); // type-selection, form
  const [selectedType, setSelectedType] = useState(null);

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setStep("form");
  };

  const handleBackToTypeSelection = () => {
    setStep("type-selection");
    setSelectedType(null);
  };

  const handleCloseModal = () => {
    setStep("type-selection");
    setSelectedType(null);
    handleClose();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => !isOpen && handleCloseModal()}
    >
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        {step === "type-selection" && (
          <TypeSelection onSelect={handleTypeSelect} />
        )}

        {step === "form" && selectedType === WORKSPACE_VARIANT.school && (
          <WorkspaceOnboardingForm
            onBack={handleBackToTypeSelection}
            onClose={handleCloseModal}
            organizationId={organizationId}
          />
        )}

        {step === "form" && selectedType === WORKSPACE_VARIANT.shopify && (
          <ShopifyOnboardingForm
            onBack={handleBackToTypeSelection}
            onClose={handleCloseModal}
            organizationId={organizationId}
          />
        )}

        {step === "form" && selectedType === WORKSPACE_VARIANT.custom && (
          <WorkspaceOnboardingForm
            variant="custom"
            onBack={handleBackToTypeSelection}
            onClose={handleCloseModal}
            organizationId={organizationId}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default WorkspaceOnboardingModal;
