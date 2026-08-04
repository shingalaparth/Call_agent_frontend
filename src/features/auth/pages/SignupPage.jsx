import { routes } from "@/app/routes/paths";
import SignupFlow from "@/features/auth/components/SignupFlow";
import ThemeSwitch from "@/shared/components/ThemeSwitch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Bot } from "lucide-react";
import { Link as RouterLink } from "react-router-dom";

const SignupPage = () => {
  return (
    <div className="relative min-h-screen">
      <div className="absolute top-6 right-6 z-10">
        <ThemeSwitch />
      </div>

      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-md">
          <Card className="shadow-2xl">
            <CardHeader className="pb-8 pt-8 flex flex-col justify-center items-center">
              <div className="mb-6 w-16 h-16 bg-foreground rounded-2xl flex items-center justify-center shadow-lg">
                <Bot className="w-8 h-8 text-primary-foreground" />
              </div>

              <CardTitle className="text-2xl font-semibold text-foreground mb-2">
                Create your account
              </CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                Get started building amazing voice experiences
              </CardDescription>
            </CardHeader>

            <CardContent className="pb-8">
              <SignupFlow />

              <div className="mt-6 text-center text-sm text-muted-foreground space-x-1">
                <span>Already have an account?</span>
                <RouterLink
                  to={routes.auth.login}
                  className="text-primary hover:underline font-medium"
                >
                  Log in
                </RouterLink>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
