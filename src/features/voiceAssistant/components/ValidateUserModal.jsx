import InputField from "@/shared/components/InputField";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import toast from "@/shared/utils/toast";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const userValidateSchema = z.object({
  publicKey: z.string().min(1, "Public Key is required"),
  privatekey: z.string().min(1, "Private key is required"),
  workspace: z.string().min(1, "Workspace ID is required"),
});

const defaultValues = {
  privatekey: "",
  publicKey: "",
  workspace: "",
};

const ValidateUserModal = ({ isOpen, onClose, onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(userValidateSchema),
    defaultValues: defaultValues,
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BASE_URL}/v1/auth/validate`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-public-key": data.publicKey,
            "x-private-key": data.privatekey,
            workspace: data.workspace,
          },
        },
      );
      const result = await response.json();
      if (response.ok) {
        // Validation successful
        window.sessionStorage.setItem("privatekey", data.privatekey);
        window.sessionStorage.setItem("publicKey", data.publicKey);
        window.localStorage.setItem("workspace", data.workspace);

        if (onSuccess) {
          toast.success(result.message);
          onSuccess();
        }
        onClose();
      } else {
        toast.error(
          result.message || "Validation failed. Please check your credentials.",
        );
      }
    } catch (err) {
      console.error("Validation error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => !open && onClose && onClose()}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Validate Access</DialogTitle>
        </DialogHeader>
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >
          <div className="space-y-4">
            <InputField
              label="Public Key"
              placeholder="Enter Public Key"
              {...register("publicKey")}
              required
              error={errors.publicKey?.message}
            />
            <InputField
              label="Private Key"
              placeholder="Enter Private Key"
              type="password"
              {...register("privatekey")}
              required
              error={errors.privatekey?.message}
            />

            <InputField
              label="Workspace"
              placeholder="Enter Workspace ID"
              {...register("workspace")}
              required
              error={errors.workspace?.message}
            />
          </div>

          <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Validating...
                </>
              ) : (
                "Validate"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ValidateUserModal;
