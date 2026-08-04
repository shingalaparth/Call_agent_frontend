import { getUsers, inviteUser } from "@/features/users/store/userSlice";
import { ROLES } from "@/shared/constants/roles";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { z } from "zod";

const validationSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .pipe(z.email("Please enter a valid email address")),
});

const InviteUser = () => {
  const dispatch = useDispatch();

  const { loading = false } = useSelector((state) => state?.user?.invite);

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    resolver: zodResolver(validationSchema),
    defaultValues: { email: "", role: ROLES.organization_admin },
  });

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      role: ROLES.organization_admin,
    };

    const result = await dispatch(inviteUser(payload));

    if (result?.data?.status_code === 200) {
      dispatch(getUsers());
      reset();
    }
  };

  return (
    <div className="max-w-[24rem] w-full">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Invite user</Label>
          <div className="flex gap-2 items-center">
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="Enter email"
              disabled={loading}
              {...register("email")}
            />
            <Button type="submit" disabled={loading || !isValid}>
              {loading ? "Sending..." : "Send"}
            </Button>
          </div>
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>
      </form>
    </div>
  );
};

export default InviteUser;
