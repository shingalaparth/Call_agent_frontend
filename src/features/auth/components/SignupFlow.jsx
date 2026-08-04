import { routes } from "@/app/routes/paths";
import CreateOrganizationForm from "@/features/auth/components/CreateOrganizationForm";
import RegisterForm from "@/features/auth/components/RegisterForm";
import { getProfileDetailsApi } from "@/features/users/store/userSlice";
import { ADMIN_ROLES } from "@/shared/constants/roles";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

const STEP = {
  REGISTER: "register",
  ORGANIZATION: "organization",
};

const SignupFlow = () => {
  const dispatch = useDispatch();

  const [step, setStep] = useState(STEP.REGISTER);
  // While we resolve an existing session (resume / already-onboarded user)
  const [bootstrapping, setBootstrapping] = useState(
    !!localStorage.getItem("accessToken"),
  );

  // Resume an existing session: empty organization means go straight to org creation.
  useEffect(() => {
    if (!localStorage.getItem("accessToken")) return;

    dispatch(getProfileDetailsApi()).then((res) => {
      const user = res?.data?.data;
      const organizations = user?.organization || [];
      const isAdmin = ADMIN_ROLES.includes(user?.role?.slug);
      if (
        !isAdmin &&
        Array.isArray(organizations) &&
        organizations.length === 0
      ) {
        setStep(STEP.ORGANIZATION);
        setBootstrapping(false);
      } else {
        window.location.replace(routes.index);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (bootstrapping) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground" />
      </div>
    );
  }

  if (step === STEP.ORGANIZATION) {
    return <CreateOrganizationForm />;
  }

  return <RegisterForm onVerified={() => setStep(STEP.ORGANIZATION)} />;
};

export default SignupFlow;
