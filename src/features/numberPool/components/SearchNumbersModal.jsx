import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiLoader } from "react-icons/fi";
import { Search, X } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Badge } from "@/shared/ui/badge";
import {
  searchNumbersApi,
  purchaseNumberApi,
} from "@/features/numberPool/store/numberPoolSlice";
import {
  COUNTRY_OPTIONS,
  PROVIDER_OPTIONS,
  DEFAULT_PROVIDER,
  formatCents,
} from "@/features/numberPool/utils/constants";

const SearchNumbersModal = ({ open, setOpen }) => {
  const dispatch = useDispatch();
  const { searchNumbers } = useSelector((s) => s.numberPool);

  const [provider, setProvider] = useState(DEFAULT_PROVIDER);
  const [countryCode, setCountryCode] = useState("IN");
  const [pattern, setPattern] = useState("");
  const [step, setStep] = useState("search");
  const [purchasingId, setPurchasingId] = useState(null);
  const [insufficientCredit, setInsufficientCredit] = useState(false);

  const results = searchNumbers.data ?? [];
  const isSearchLoading = searchNumbers.loading;

  const handleSearch = async () => {
    setInsufficientCredit(false);
    const params = { countryCode, provider };
    if (pattern.trim()) params.pattern = pattern.trim();

    const response = await dispatch(searchNumbersApi(params));
    if (response) setStep("results");
  };

  const handlePurchase = async (item) => {
    setPurchasingId(item.number);
    setInsufficientCredit(false);
    try {
      await dispatch(
        purchaseNumberApi({
          number: item.number,
          provider: item.provider || provider,
          countryCode: countryCode,
          numberType: item.numberType || "local",
          setupFeeCents: item.setupFeeCents,
        }),
      );
      handleClose();
    } catch (err) {
      if (err?.response?.status === 402) {
        setInsufficientCredit(true);
      }
    } finally {
      setPurchasingId(null);
    }
  };

  const handleClose = () => {
    setStep("search");
    setProvider(DEFAULT_PROVIDER);
    setCountryCode("IN");
    setPattern("");
    setInsufficientCredit(false);
    setPurchasingId(null);
    setOpen(false);
  };

  const handleBack = () => {
    setStep("search");
    setInsufficientCredit(false);
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent className="sm:max-w-[520px]" showCloseButton={false}>
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle>
            {step === "search" ? "Get a Phone Number" : "Available Numbers"}
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="h-8 w-8 rounded-full hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        {/* ── STEP 1: Search Form ── */}
        {step === "search" && (
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label>Provider</Label>
              <Select value={provider} onValueChange={setProvider}>
                <SelectTrigger>
                  <SelectValue placeholder="Select provider" />
                </SelectTrigger>
                <SelectContent>
                  {PROVIDER_OPTIONS.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>Country</Label>
              <Select value={countryCode} onValueChange={setCountryCode}>
                <SelectTrigger>
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  {COUNTRY_OPTIONS.map((c) => (
                    <SelectItem key={c.value} value={c.value}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>
                Number Pattern{" "}
                <span className="text-muted-foreground text-xs">
                  (optional)
                </span>
              </Label>
              <Input
                placeholder="e.g. 555"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>

            <Button
              className="w-full"
              onClick={handleSearch}
              disabled={isSearchLoading || !countryCode}
            >
              {isSearchLoading ? (
                <>
                  <FiLoader className="animate-spin mr-2" size={16} />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Search Numbers
                </>
              )}
            </Button>
          </div>
        )}

        {/* ── STEP 2: Results List ── */}
        {step === "results" && (
          <div className="space-y-3 py-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
              className="text-muted-foreground -ml-1"
            >
              ← Back to Search
            </Button>

            {insufficientCredit && (
              <div className="rounded-md bg-destructive/10 border border-destructive/30 px-3 py-2 text-sm text-destructive">
                Insufficient credit balance. Please top up your wallet to
                purchase additional numbers.
              </div>
            )}

            {results.length === 0 ? (
              <p className="text-center text-muted-foreground py-8 text-sm">
                No numbers found for the selected criteria.
              </p>
            ) : (
              <div className="max-h-[360px] overflow-y-auto space-y-2 pr-1">
                {results.map((item) => {
                  const isFreeSetup = item.setupFeeCents === 0;
                  const isPurchasing = purchasingId === item.number;

                  return (
                    <div
                      key={item.number}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border p-3 hover:bg-muted/40 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold font-mono text-sm">
                            {item.number}
                          </span>
                          {isFreeSetup && (
                            <Badge className="bg-green-500/20 text-green-500 border-green-500/30 text-xs">
                              Free setup
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {item.countryCode} · {item.numberType || "local"} ·{" "}
                          {formatCents(item.monthlyRateCents)}/mo
                          {item.setupFeeCents > 0 &&
                            ` · Setup: ${formatCents(item.setupFeeCents)}`}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => handlePurchase(item)}
                        disabled={isPurchasing || !!purchasingId}
                      >
                        {isPurchasing ? (
                          <FiLoader className="animate-spin" size={14} />
                        ) : (
                          "Purchase"
                        )}
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default SearchNumbersModal;
