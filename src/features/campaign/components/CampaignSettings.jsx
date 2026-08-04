import { CountryCodeSelect } from "@/features/campaign/components/CountryCodeSelect";
import { useTimezone } from "@/features/campaign/hooks/useTimezone";
import {
  reAttemptPeriodOptions,
  maxCallDurationOptions,
  maxConcurrentCallsOptions,
  maxRescheduledCountOptions,
  retryOptions,
} from "@/features/campaign/utils/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/shared/ui/button";
import { Calendar } from "@/shared/ui/calendar";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/shared/ui/command";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Separator } from "@/shared/ui/separator";
import { format, startOfDay } from "date-fns";
import {
  CalendarIcon,
  Check,
  Clock,
  InfoIcon,
  PhoneCall,
  RotateCcw,
  Plus,
  Trash2,
  Timer,
} from "lucide-react";
import { RxCaretSort } from "react-icons/rx";

const CampaignSettings = ({
  campaignSettings,
  setCampaignSettings,
  isEdit = false,
}) => {
  const { timezoneSearch, setTimezoneSearch, filteredTimezones } =
    useTimezone();

  const handleStartDateSelect = (date) => {
    setCampaignSettings((prev) => ({
      ...prev,
      startDate: date,
    }));
  };

  const handleEndDateSelect = (date) => {
    setCampaignSettings((prev) => ({
      ...prev,
      endDate: date,
    }));
  };

  const formatDate = (date) => {
    if (!date) return "Select date";
    return format(date, "yyyy-MM-dd");
  };

  const handleAddSlot = () => {
    setCampaignSettings((prev) => ({
      ...prev,
      slots: [...(prev.slots || []), { startTime: "09:00", endTime: "17:00" }],
    }));
  };

  const handleRemoveSlot = (index) => {
    setCampaignSettings((prev) => ({
      ...prev,
      slots: prev.slots.filter((_, i) => i !== index),
    }));
  };

  const handleSlotChange = (index, field, value) => {
    setCampaignSettings((prev) => {
      const newSlots = [...prev.slots];
      newSlots[index] = { ...newSlots[index], [field]: value };
      return { ...prev, slots: newSlots };
    });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-foreground text-sm sm:text-base font-medium">
          Campaign Settings *
        </Label>

        <div className="bg-card/5 border border-border rounded-lg p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-foreground text-sm font-medium">
                Campaign Start Date
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal border-border bg-card/5 text-foreground hover:bg-accent cursor-pointer",
                      !campaignSettings.startDate && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formatDate(campaignSettings.startDate)}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-popover border-border text-popover-foreground">
                  <div className="p-3">
                    <Calendar
                      mode="single"
                      selected={campaignSettings.startDate}
                      onSelect={handleStartDateSelect}
                      disabled={(date) => date < startOfDay(new Date())}
                      initialFocus
                      className="text-foreground"
                    />
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label className="text-foreground text-sm font-medium">
                Campaign End Date
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal border-border bg-card/5 text-foreground hover:bg-accent cursor-pointer",
                      !campaignSettings.endDate && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formatDate(campaignSettings.endDate)}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-popover border-border text-popover-foreground">
                  <div className="p-3">
                    <Calendar
                      mode="single"
                      selected={campaignSettings.endDate}
                      onSelect={handleEndDateSelect}
                      disabled={(date) =>
                        date < startOfDay(new Date()) ||
                        (campaignSettings.startDate &&
                          date < startOfDay(campaignSettings.startDate))
                      }
                      initialFocus
                      className="text-foreground"
                    />
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-foreground text-sm font-medium">
              Country & Timezone *
            </Label>
            <div className="flex gap-2">
              <CountryCodeSelect
                value={{
                  iso2: campaignSettings.country || "in",
                  dialCode: campaignSettings.countryCode || "+91",
                }}
                onChange={(country) => {
                  setCampaignSettings((prev) => ({
                    ...prev,
                    country: country?.iso2 || "in",
                    countryCode: country?.dialCode
                      ? `+${country.dialCode}`
                      : "+91",
                  }));
                }}
                disabled={isEdit}
              />

              <div className="flex-1 min-w-0 max-w-[80%] md:max-w-none">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      disabled={isEdit}
                      className={cn(
                        "w-full justify-between bg-card/10 border-border text-foreground hover:bg-accent cursor-pointer",
                        "text-xs xs:text-sm sm:text-base",
                        "h-8 xs:h-9 sm:h-10 md:h-11",
                        "px-2 xs:px-3 sm:px-4",
                        !campaignSettings.timezone && "text-muted-foreground",
                      )}
                    >
                      <span className="truncate mr-2 text-left">
                        {campaignSettings.timezone
                          ? filteredTimezones.find(
                              ({ timezone }) =>
                                timezone === campaignSettings.timezone,
                            )
                            ? `(UTC${
                                filteredTimezones.find(
                                  ({ timezone }) =>
                                    timezone === campaignSettings.timezone,
                                ).offset
                              }) ${campaignSettings.timezone}`
                            : campaignSettings.timezone
                          : "Select timezone..."}
                      </span>
                      <RxCaretSort className="h-3 w-3 xs:h-4 xs:w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className={cn(
                      "p-0 bg-[#3B3B42] border-gray-700",
                      "w-[calc(100vw-2rem)] xs:w-[calc(100vw-3rem)] sm:w-full",
                      "max-w-[calc(100vw-2rem)] xs:max-w-[calc(100vw-3rem)] sm:max-w-md md:max-w-xl lg:max-w-2xl",
                      "mx-auto",
                    )}
                    align="start"
                    side="bottom"
                    sideOffset={4}
                  >
                    <Command>
                      <CommandInput
                        placeholder="Search timezone..."
                        value={timezoneSearch}
                        onValueChange={setTimezoneSearch}
                        className={cn(
                          "text-foreground border-none bg-transparent placeholder:text-muted-foreground",
                          "px-2 xs:px-3 sm:px-4",
                          "py-1.5 xs:py-2 sm:py-2.5",
                          "text-xs xs:text-sm sm:text-base",
                        )}
                      />
                      <CommandEmpty className="text-muted-foreground py-4 xs:py-6 text-center text-xs xs:text-sm">
                        No timezone found.
                      </CommandEmpty>
                      <CommandGroup
                        className={cn(
                          "max-h-48 xs:max-h-56 sm:max-h-60 md:max-h-64 lg:max-h-72",
                          "overflow-y-auto",
                          "text-xs xs:text-sm sm:text-base",
                        )}
                      >
                        {filteredTimezones.map(({ timezone, offset }) => (
                          <CommandItem
                            key={timezone}
                            value={timezone}
                            onSelect={(currentValue) => {
                              setCampaignSettings((prev) => ({
                                ...prev,
                                timezone:
                                  currentValue === campaignSettings.timezone
                                    ? ""
                                    : currentValue,
                              }));
                              setTimezoneSearch("");
                            }}
                            className={cn(
                              "text-foreground hover:bg-accent cursor-pointer",
                              "px-2 xs:px-3 sm:px-4",
                              "py-1.5 xs:py-2 sm:py-2.5",
                              "min-h-[2rem] xs:min-h-[2.25rem] sm:min-h-[2.5rem]",
                            )}
                          >
                            <Check
                              className={cn(
                                "mr-1.5 xs:mr-2 h-3 w-3 xs:h-4 xs:w-4 shrink-0",
                                campaignSettings.timezone === timezone
                                  ? "opacity-100"
                                  : "opacity-0",
                              )}
                            />
                            <span className="truncate">
                              {`(UTC${offset}) ${timezone}`}
                            </span>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-border" />

      <div className="space-y-2">
        <Label className="text-foreground text-sm sm:text-base font-medium">
          Call Settings *
        </Label>

        <div className="bg-card/5 border border-border rounded-lg p-4 space-y-4">
          {/* Call Time */}
          {/* Time Slots */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-foreground text-sm font-medium">
                Time Slots
              </Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddSlot}
                className="h-8 text-xs border-dashed"
              >
                <Plus className="mr-2 h-3.5 w-3.5" />
                Add Slot
              </Button>
            </div>

            <div className="space-y-3">
              {(campaignSettings.slots || []).map((slot, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 relative group"
                >
                  {/* From */}
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">
                      Start Time
                    </Label>
                    <Input
                      type="time"
                      value={slot.startTime}
                      onChange={(e) =>
                        handleSlotChange(index, "startTime", e.target.value)
                      }
                      onFocus={(e) =>
                        e.target.showPicker && e.target.showPicker()
                      }
                      onClick={(e) =>
                        e.target.showPicker && e.target.showPicker()
                      }
                      className="bg-card/10 border-border text-foreground focus:border-ring [color-scheme:dark] cursor-pointer"
                    />
                  </div>

                  {/* To */}
                  <div className="space-y-2 relative">
                    <Label className="text-xs text-muted-foreground">
                      End Time
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        type="time"
                        value={slot.endTime}
                        onChange={(e) =>
                          handleSlotChange(index, "endTime", e.target.value)
                        }
                        onFocus={(e) =>
                          e.target.showPicker && e.target.showPicker()
                        }
                        onClick={(e) =>
                          e.target.showPicker && e.target.showPicker()
                        }
                        className="bg-card/10 border-border text-foreground focus:border-ring [color-scheme:dark] cursor-pointer"
                      />
                      {(campaignSettings.slots || []).length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveSlot(index)}
                          className="h-10 w-10 text-muted-foreground hover:text-destructive hover:bg-destructive/10 shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-1 text-xs text-muted-foreground">
              <InfoIcon className="h-3.5 w-3.5 mt-[1px]" />
              <span>Calls will only be made within these time slots</span>
            </div>
          </div>

          {/* Retry & Cooldown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Retry Count */}
            <div className="space-y-1">
              <Label className="text-foreground text-sm font-medium">
                Retry Count
              </Label>

              <div className="relative">
                <RotateCcw className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                <Select
                  value={campaignSettings.retryCount}
                  onValueChange={(value) =>
                    setCampaignSettings((prev) => ({
                      ...prev,
                      retryCount: Number(value),
                    }))
                  }
                >
                  <SelectTrigger className="w-full bg-card/10 border-border pl-10">
                    <SelectValue placeholder="Select retry count" />
                  </SelectTrigger>
                  <SelectContent>
                    {retryOptions.map((count) => (
                      <SelectItem key={count} value={count}>
                        {count}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-1 text-xs text-muted-foreground">
                <InfoIcon className="h-3.5 w-3.5 mt-[1px]" />
                <span>Extra retry calls after the first call</span>
              </div>
            </div>

            {/* Re-Attempt Period */}
            <div className="space-y-1">
              <Label className="text-foreground text-sm font-medium">
                Re-Attempt Period
              </Label>

              <div className="relative">
                <Timer className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                <Select
                  value={campaignSettings.reAttemptPeriod}
                  onValueChange={(value) =>
                    setCampaignSettings((prev) => ({
                      ...prev,
                      reAttemptPeriod: Number(value),
                    }))
                  }
                >
                  <SelectTrigger className="w-full bg-card/10 border-border pl-10">
                    <SelectValue placeholder="Select time gap" />
                  </SelectTrigger>
                  <SelectContent>
                    {reAttemptPeriodOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-1 text-xs text-muted-foreground">
                <InfoIcon className="h-3.5 w-3.5 mt-[1px]" />
                <span>Wait time before making the next retry call</span>
              </div>
            </div>
          </div>

          {/* Concurrent & Duration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Concurrent Calls */}
            <div className="space-y-1">
              <Label className="text-foreground text-sm font-medium">
                Concurrent Calls
              </Label>

              <div className="relative">
                <PhoneCall className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                <Select
                  value={campaignSettings.maxConcurrentCalls}
                  onValueChange={(value) =>
                    setCampaignSettings((prev) => ({
                      ...prev,
                      maxConcurrentCalls: Number(value),
                    }))
                  }
                >
                  <SelectTrigger className="w-full bg-card/10 border-border pl-10">
                    <SelectValue placeholder="Select count" />
                  </SelectTrigger>
                  <SelectContent>
                    {maxConcurrentCallsOptions.map((count) => (
                      <SelectItem key={count} value={count}>
                        {count}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-1 text-xs text-muted-foreground">
                <InfoIcon className="h-3.5 w-3.5 mt-[1px]" />
                <span>How many calls can happen at the same time</span>
              </div>
            </div>

            {/* Max Call Duration */}
            <div className="space-y-1">
              <Label className="text-foreground text-sm font-medium">
                Maximum Call Duration
              </Label>

              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                <Select
                  value={campaignSettings.maximumCallDuration}
                  onValueChange={(value) =>
                    setCampaignSettings((prev) => ({
                      ...prev,
                      maximumCallDuration: Number(value),
                    }))
                  }
                >
                  <SelectTrigger className="w-full bg-card/10 border-border pl-10">
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    {maxCallDurationOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-1 text-xs text-muted-foreground">
                <InfoIcon className="h-3.5 w-3.5 mt-[1px]" />
                <span>Call will auto end after this time</span>
              </div>
            </div>
          </div>

          {/* Reschedule */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <Label className="text-foreground text-sm font-medium">
                Max Reschedule Count
              </Label>

              <div className="relative">
                <RotateCcw className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                <Select
                  value={campaignSettings.maxRescheduledCount}
                  onValueChange={(value) =>
                    setCampaignSettings((prev) => ({
                      ...prev,
                      maxRescheduledCount: Number(value),
                    }))
                  }
                >
                  <SelectTrigger className="w-full bg-card/10 border-border pl-10">
                    <SelectValue placeholder="Select count" />
                  </SelectTrigger>
                  <SelectContent>
                    {maxRescheduledCountOptions.map((count) => (
                      <SelectItem key={count} value={count}>
                        {count}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-1 text-xs text-muted-foreground">
                <InfoIcon className="h-3.5 w-3.5 mt-[1px]" />
                <span>How many times a call can be scheduled again</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignSettings;
