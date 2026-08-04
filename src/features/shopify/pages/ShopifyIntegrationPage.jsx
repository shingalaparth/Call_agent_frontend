import { useEffect, useState, useCallback } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { routes } from "@/app/routes/paths";
import ThemeSwitch from "@/shared/components/ThemeSwitch";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import {
    CheckCircle2,
    ArrowRight,
    RotateCcw,
    Unplug,
} from "lucide-react";

const COUNTDOWN_SECONDS = 15;

const ShopifyIntegrationPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const isSuccess = searchParams.get("success") === "true";
    const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);

    const handleContinue = useCallback(() => {
        navigate(routes.index, { replace: true });
    }, [navigate]);

    useEffect(() => {
        if (countdown <= 0) {
            handleContinue();
            return;
        }

        const timer = setInterval(() => {
            setCountdown((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [countdown, handleContinue]);

    return (
        <div className="relative min-h-screen">
            {/* Theme toggle */}
            <div className="absolute top-6 right-6 z-10">
                <ThemeSwitch />
            </div>

            <div className="flex items-center justify-center min-h-screen px-4">
                <div className="w-full max-w-md animate-slide-up">
                    <Card className="shadow-2xl">
                        <CardHeader className="pb-8 pt-8 flex flex-col justify-center items-center">
                            {/* Icon */}
                            <div
                                className={`mb-6 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${isSuccess
                                    ? "bg-emerald-500/15 ring-1 ring-emerald-500/20"
                                    : "bg-destructive/15 ring-1 ring-destructive/20"
                                    }`}
                            >
                                {isSuccess ? (
                                    <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                                ) : (
                                    <Unplug className="w-8 h-8 text-destructive" />
                                )}
                            </div>

                            {/* Title */}
                            <CardTitle className="text-2xl font-semibold text-foreground mb-2 text-center">
                                {isSuccess
                                    ? "Welcome to Voice Agents!"
                                    : "Integration Failed"}
                            </CardTitle>

                            {/* Subtitle */}
                            <CardDescription className="text-base text-muted-foreground text-center max-w-sm">
                                {isSuccess
                                    ? "You have successfully integrated Voice Agents into your Shopify app. You're all set to get started!"
                                    : "Something went wrong while integrating Voice Agents with your Shopify app. Please try again."}
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="pb-8">
                            {/* Failure recommendation */}
                            {!isSuccess && (
                                <div className="mb-6 flex items-start gap-3 rounded-lg bg-destructive/10 border border-destructive/20 p-4">
                                    <RotateCcw className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                                    <p className="text-sm text-foreground leading-relaxed">
                                        We recommend{" "}
                                        <span className="font-semibold">uninstalling</span> the
                                        Voice Agents app from your Shopify store and{" "}
                                        <span className="font-semibold">installing it again</span>{" "}
                                        to resolve this issue.
                                    </p>
                                </div>
                            )}

                            {/* Countdown timer */}
                            <div className="flex flex-col items-center gap-4">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <span>Automatically redirect in</span>
                                    <span
                                        className={`inline-flex items-center justify-center w-6 h-6 rounded-full font-bold text-sm transition-all ${isSuccess
                                            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                            : "bg-destructive/15 text-destructive"
                                            }`}
                                    >
                                        {countdown}
                                    </span>
                                </div>

                                {/* Progress bar */}
                                <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-1000 ease-linear ${isSuccess ? "bg-emerald-500" : "bg-destructive"
                                            }`}
                                        style={{
                                            width: `${((COUNTDOWN_SECONDS - countdown) / COUNTDOWN_SECONDS) * 100}%`,
                                        }}
                                    />
                                </div>

                                {/* Continue button */}
                                <Button
                                    onClick={handleContinue}
                                    size="lg"
                                    className={`w-full mt-2 ${isSuccess
                                        ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                                        : ""
                                        }`}
                                    variant={isSuccess ? undefined : "default"}
                                >
                                    Continue
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </div>

                            {/* Footer branding */}
                            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                                <span>Voice Agents × Shopify</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ShopifyIntegrationPage;
