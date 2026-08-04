import EmailLogin from "@/features/auth/components/EmailLogin";
import GoogleLogin from "@/features/auth/components/GoogleLogin";
import Link from "@/shared/components/Link";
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

const LoginPage = () => {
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
                Welcome to Voice Agents!
              </CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                Sign in to continue building amazing voice experiences
              </CardDescription>
            </CardHeader>

            <CardContent className="pb-8">
              {/* Email Login Component */}
              <div className="mb-6">
                <EmailLogin />
              </div>

              {/* Divider */}
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or</span>
                </div>
              </div>

              {/* Google Login Component */}
              <GoogleLogin />

              <div className="mt-6 text-center text-sm text-muted-foreground space-x-1">
                <span>Don&apos;t have an account?</span>
                <RouterLink
                  to="/signup"
                  className="text-primary hover:underline font-medium"
                >
                  Sign up
                </RouterLink>
              </div>

              <div className="mt-6 px-4 text-center text-sm text-muted-foreground space-x-1">
                <span>By continuing, you agree to our</span>
                <Link href="/terms-conditions">Terms of Service</Link>
                <span>and</span>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
