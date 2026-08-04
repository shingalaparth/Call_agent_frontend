import { getOrganizationDetailAPI } from "@/features/organization/store/organizationSlice";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Skeleton } from "@/shared/ui/skeleton";
import { Check, Copy, Eye, EyeOff, KeyRound } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const CopyableField = ({ label, description, value, secret = false }) => {
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(!secret);

  const handleCopy = async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const display = !value
    ? "—"
    : secret && !revealed
    ? "•".repeat(Math.min(value.length, 32))
    : value;

  return (
    <div className="space-y-1.5">
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2">
        <span className="flex-1 break-all font-mono text-sm text-foreground">
          {display}
        </span>
        {secret && value && (
          <ShowToolTip tooltipContent={revealed ? "Hide" : "Reveal"}>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => setRevealed((v) => !v)}
              aria-label={revealed ? "Hide secret" : "Reveal secret"}
            >
              {revealed ? (
                <EyeOff className="h-3.5 w-3.5 text-muted-foreground" />
              ) : (
                <Eye className="h-3.5 w-3.5 text-muted-foreground" />
              )}
            </Button>
          </ShowToolTip>
        )}
        <ShowToolTip tooltipContent={copied ? "Copied!" : "Copy"}>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={handleCopy}
            disabled={!value}
            aria-label={`Copy ${label}`}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-green-500" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-muted-foreground" />
            )}
          </Button>
        </ShowToolTip>
      </div>
    </div>
  );
};

const API_DOCS_URL = import.meta.env.VITE_API_DOCS_URL;

const DeveloperPage = () => {
  const dispatch = useDispatch();
  const { organizationDetail } = useSelector((state) => state?.organization);
  const { loading, data } = organizationDetail || {};

  useEffect(() => {
    dispatch(getOrganizationDetailAPI());
  }, [dispatch]);

  return (
    <div className="h-full overflow-y-auto">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Developer</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          API credentials for programmatic access to your organization.
        </p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-primary" />
            API Keys
          </CardTitle>
          <CardDescription>
            Use these credentials to authenticate API requests. Keep your API
            Secret confidential and treat it like a password.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {loading && !data ? (
            <>
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </>
          ) : (
            <>
              <CopyableField
                label="Org ID"
                description="Your organization's unique identifier."
                value={data?._id}
              />
              <CopyableField
                label="API Key"
                description="Public key"
                value={data?.publicKey}
              />
              <CopyableField
                label="API Secret"
                description="Private key. Keep it secret."
                value={data?.privateKey}
                secret
              />
              {API_DOCS_URL && (
                <CopyableField
                  label="API Docs"
                  description="Interactive API documentation for this environment."
                  value={API_DOCS_URL}
                />
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DeveloperPage;
