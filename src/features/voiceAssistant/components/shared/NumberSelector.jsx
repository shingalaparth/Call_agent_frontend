import { fetchPurchasedNumbersApi } from "@/features/numberPool/store/numberPoolSlice";
import { SYSTEM_DEFAULT_PROVIDER, NUMBER_STATUS } from "@/features/numberPool/utils/constants";
import SectionCard from "@/shared/components/Section";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/ui/alert-dialog";
import { Badge } from "@/shared/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const NumberSelector = ({
  direction,
  selectedId,
  onSelect,
  onProviderChange,
}) => {
  const dispatch = useDispatch();
  const { data: numbers = [], loading } = useSelector(
    (state) => state.numberPool.purchasedNumbers,
  );

  const [selectedProvider, setSelectedProvider] = useState("");
  const [pendingNumberId, setPendingNumberId] = useState(null);
  const onProviderChangeRef = useRef(onProviderChange);
  useEffect(() => {
    onProviderChangeRef.current = onProviderChange;
  });

  useEffect(() => {
    dispatch(
      fetchPurchasedNumbersApi({
        select: {
          _id: 1,
          number: 1,
          provider: 1,
          numberType: 1,
          status: 1,
          inboundAssistant: 1,
        },
      }),
    );
  }, [dispatch]);

  const activeNumbers = useMemo(
    () => numbers.filter((n) => n.status === NUMBER_STATUS.active),
    [numbers],
  );

  const providers = useMemo(
    () =>
      [...new Set(activeNumbers.map((n) => n.provider).filter(Boolean))].filter(
        (p) => (direction === "inbound" ? p !== SYSTEM_DEFAULT_PROVIDER : true),
      ),
    [activeNumbers, direction],
  );

  useEffect(() => {
    if (providers.length === 0) return;

    if (selectedId) {
      const match = activeNumbers.find((n) => n._id === selectedId);
      if (match?.provider && match.provider !== selectedProvider) {
        setSelectedProvider(match.provider);
        onProviderChangeRef.current?.(match.provider);
      }
    } else if (!selectedProvider) {
      setSelectedProvider(providers[0]);
      onProviderChangeRef.current?.(providers[0]);
    }
  }, [providers, selectedId, activeNumbers, selectedProvider]);

  const filteredNumbers = useMemo(
    () => activeNumbers.filter((n) => n.provider === selectedProvider),
    [activeNumbers, selectedProvider],
  );

  const handleProviderChange = (provider) => {
    setSelectedProvider(provider);
    onSelect(null);
    onProviderChangeRef.current?.(provider);
  };

  const handleNumberChange = (val) => {
    const id = val || null;
    if (!id) {
      onSelect(null);
      return;
    }
    const num = activeNumbers.find((n) => n._id === id);
    const usedBy = num?.inboundAssistant;
    if (direction === "inbound" && usedBy && id !== selectedId) {
      setPendingNumberId(id);
    } else {
      onSelect(id);
    }
  };

  const pendingNumber = pendingNumberId
    ? activeNumbers.find((n) => n._id === pendingNumberId)
    : null;

  return (
    <>
      <SectionCard
        title={
          direction === "outbound"
            ? "Outbound Phone Number"
            : "Inbound Phone Number"
        }
        description={
          direction === "outbound"
            ? "Select a number the assistant will call from when making outbound calls."
            : "Select the number customers will call to reach this assistant."
        }
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          {/* Provider selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">
              Provider <span aria-hidden="true" className="text-destructive">*</span>
            </label>
            <Select
              value={selectedProvider}
              onValueChange={handleProviderChange}
              disabled={loading || providers.length === 0}
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select provider" />
              </SelectTrigger>
              <SelectContent>
                {providers.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Number selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">
              Phone Number <span aria-hidden="true" className="text-destructive">*</span>
            </label>
            <Select
              value={selectedId ?? ""}
              onValueChange={handleNumberChange}
              disabled={
                loading ||
                filteredNumbers.length === 0 ||
                selectedProvider === SYSTEM_DEFAULT_PROVIDER
              }
            >
              <SelectTrigger className="w-56">
                <SelectValue
                  placeholder={
                    loading
                      ? "Loading…"
                      : filteredNumbers.length === 0
                      ? "No numbers available"
                      : selectedProvider === SYSTEM_DEFAULT_PROVIDER
                      ? filteredNumbers[0]?.number ? `${filteredNumbers[0].number} · Default` : "No numbers available"
                      : "Select a number"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {filteredNumbers.map((n) => {
                  const usedBy = n.inboundAssistant;
                  const isUsedElsewhere = direction === "inbound" && usedBy && n._id !== selectedId;
                  const isDefault = n.provider === SYSTEM_DEFAULT_PROVIDER;
                  return (
                    <SelectItem key={n._id ?? n.number} value={n._id ?? n.number}>
                      <div className="flex flex-col gap-0.5">
                        <span>
                          {n.number}
                          {n.numberType ? ` · ${n.numberType}` : ""}
                        </span>
                        {isDefault && (
                          <span className="flex items-center gap-1">
                            <Badge variant="secondary" className="text-[10px] px-1 py-0 h-4">
                              Default
                            </Badge>
                            <span className="text-[10px] text-muted-foreground">System default</span>
                          </span>
                        )}
                        {isUsedElsewhere && (
                          <span className="flex items-center">
                            <Badge variant="secondary" className="text-[10px] px-1 py-0 h-4">
                              In use
                            </Badge>
                          </span>
                        )}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
        </div>
      </SectionCard>

      <AlertDialog
        open={!!pendingNumberId}
        onOpenChange={(open) => {
          if (!open) setPendingNumberId(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Number already in use</AlertDialogTitle>
            <AlertDialogDescription>
              <strong>{pendingNumber?.number}</strong> is currently assigned to{" "}
              <strong>{`"${pendingNumber?.inboundAssistant?.name}"`}</strong>.
              Selecting it here will remove it from that assistant. Do you want
              to continue?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setPendingNumberId(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                onSelect(pendingNumberId);
                setPendingNumberId(null);
              }}
            >
              Yes, reassign
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default NumberSelector;
