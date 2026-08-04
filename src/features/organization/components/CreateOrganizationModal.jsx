import {
  createOrganizationAPI,
  getOrganizationListAPI,
} from "@/features/organization/store/organizationSlice";
import InputField from "@/shared/components/InputField";
import { Button } from "@/shared/ui/button";
import { Checkbox } from "@/shared/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { Info, Loader2 } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { z } from "zod";

const defaultValues = {
  email: "",
  organizationName: "",
  isAffiliated: false,
};

const createOrganizationSchema = z.object({
  organizationName: z.string().trim().min(1, "Organization name is required"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .pipe(z.email("Please enter a valid email address")),
  isAffiliated: z.boolean().optional(),
});

const CreateOrganizationModal = ({ open, setOpen }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const {
    handleSubmit,
    formState: { errors, isValid },
    register,
    control,
    reset,
  } = useForm({
    resolver: zodResolver(createOrganizationSchema),
    defaultValues,
    mode: "onChange",
  });

  const handleClose = () => {
    reset();
    setOpen(false);
  };

  const onSubmit = async (data) => {
    setLoading(true);

    const payload = {
      email: data.email.trim(),
      name: data.organizationName.trim(),
      isAffiliated: data.isAffiliated,
    };

    dispatch(createOrganizationAPI(payload)).then((res) => {
      if (res?.data?.status_code === 201) {
        dispatch(getOrganizationListAPI());
        handleClose();
      }
      setLoading(false);
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create Organization</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <InputField
            label="Organization Name"
            placeholder="Enter organization name"
            required
            {...register("organizationName")}
            error={errors.organizationName?.message}
          />

          <InputField
            label="Email"
            type="email"
            placeholder="Enter email address"
            required
            {...register("email")}
            error={errors.email?.message}
          />

          <div className="flex items-center gap-2 -mt-2">
            <Info className="h-4 w-4 text-gray-400" />
            <p className="text-sm text-gray-400">
              This email will receive access to the organization.
            </p>
          </div>

          <div className="flex items-center space-x-2 pt-2">
            <Controller
              control={control}
              name="isAffiliated"
              render={({ field }) => (
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  id="isAffiliated"
                />
              )}
            />
            <label htmlFor="isAffiliated" className="text-sm font-medium">
              Affiliated Organization
            </label>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={!isValid || loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Organization"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateOrganizationModal;
