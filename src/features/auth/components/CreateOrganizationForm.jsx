import { routes } from "@/app/routes/paths";
import { registerOrganizationAPI } from "@/features/auth/store/authSlice";
import InputField from "@/shared/components/InputField";
import { Button } from "@/shared/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1, "Organization name is required"),
});

const CreateOrganizationForm = () => {
  const dispatch = useDispatch();
  const { register: registerState } = useSelector((state) => state?.auth || {});

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { name: "" },
    mode: "onChange",
    resolver: zodResolver(schema),
  });

  const handleCreateOrganization = handleSubmit((data) => {
    if (registerState?.organization?.loading) return;

    dispatch(registerOrganizationAPI(data.name)).then((res) => {
      if (!res?.error) {
        window.location.replace(routes.index);
      }
    });
  });

  return (
    <form className="space-y-4" onSubmit={handleCreateOrganization}>
      <InputField
        label="Organization name"
        placeholder="e.g. Acme Inc"
        required
        {...register("name")}
        error={errors.name?.message}
      />

      <Button
        className="w-full text-base font-medium"
        type="submit"
        size="lg"
        disabled={registerState?.organization?.loading}
      >
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5" />
          <span>
            {registerState?.organization?.loading
              ? "Creating..."
              : "Create organization"}
          </span>
        </div>
      </Button>
    </form>
  );
};

export default CreateOrganizationForm;
