import { cloneAssistantApi } from "@/features/voiceAssistant/store/voiceAssistantSlice";
import InputField from "@/shared/components/InputField";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { Copy } from "lucide-react";
import { useForm } from "react-hook-form";
import { FiLoader } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1, "Assistant name is required"),
});

const VoiceAssistantCloneModal = ({ isOpen, onClose, assistantId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cloneVoiceAssistant } = useSelector((state) => state?.voiceAssistant);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    defaultValues: { name: "" },
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit = async (data) => {
    if (!assistantId) {
      console.error("Assistant ID is required to clone");
      return;
    }
    const payload = {
      assistantId,
      name: data.name.trim(),
    };
    const response = await dispatch(cloneAssistantApi(payload, navigate));
    if (response?.data?.status_code === 200) {
      handleClose();
    }
  };
  if (!isOpen || !assistantId) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent onClick={(e) => e.stopPropagation()} className="w-[95vw] !max-w-md mx-auto bg-card backdrop-blur-sm border border-border text-foreground">
        <DialogHeader className="relative">
          <DialogTitle className="text-foreground text-xl sm:text-2xl pr-10">
            Clone Assistant
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <InputField
            label="Assistant Name"
            placeholder="Enter assistant name"
            disabled={cloneVoiceAssistant?.loading}
            {...register("name")}
            error={errors?.name?.message}
            className="w-full"
            required
          />

          <DialogFooter className="pt-4 flex flex-col md:flex-row gap-2">
            <Button
              type="button"
              onClick={handleClose}
              disabled={cloneVoiceAssistant?.loading}
              variant="outline"
              className="w-full sm:w-auto order-2 sm:order-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={cloneVoiceAssistant?.loading || !isValid}
              className="w-full sm:w-auto order-1 sm:order-2"
            >
              {cloneVoiceAssistant?.loading ? (
                <>
                  <FiLoader className="animate-spin w-4 h-4 mr-2" />
                  Cloning...
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Clone Assistant
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default VoiceAssistantCloneModal;
