import { WORKING_DAYS } from "@/features/voiceAssistant/utils/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/shared/ui/button";
import { Calendar } from "@/shared/ui/calendar";
import { Checkbox } from "@/shared/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const AvailabilityCheckModal = ({
  isOpen,
  onClose,
  onSave,
  initialData = {},
}) => {
  // initialData format: { workingDays: [], workingHours: [], holidays: [] }

  const getInitialWorkingDays = useCallback(() => {
    return initialData.workingDays || [];
  }, [initialData.workingDays]);

  const getInitialWorkingHours = useCallback(() => {
    const hours = initialData.workingHours || [];
    const days = initialData.workingDays || [];
    const result = {};

    days.forEach((day, index) => {
      if (hours[index]) {
        result[day] = {
          from: hours[index].start || "09:00",
          to: hours[index].end || "17:00",
        };
      }
    });
    return result;
  }, [initialData.workingDays, initialData.workingHours]);

  const getInitialHolidays = useCallback(() => {
    const holidays = initialData.holidays || [];
    return holidays.map((h) => new Date(h)).filter((d) => !isNaN(d.getTime()));
  }, [initialData.holidays]);

  const [workingDays, setWorkingDays] = useState(getInitialWorkingDays);
  const [workingHours, setWorkingHours] = useState(getInitialWorkingHours);
  const [holidays, setHolidays] = useState(getInitialHolidays);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setWorkingDays(getInitialWorkingDays());
      setWorkingHours(getInitialWorkingHours());
      setHolidays(getInitialHolidays());
      setErrors({});
    }
  }, [
    isOpen,
    getInitialWorkingDays,
    getInitialWorkingHours,
    getInitialHolidays,
  ]);

  const handleDayToggle = (day) => {
    setWorkingDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleHourChange = (day, field, value) => {
    setWorkingHours((prev) => ({
      ...prev,
      [day]: {
        ...(prev[day] || { from: "09:00", to: "17:00" }),
        [field]: value,
      },
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (workingDays.length === 0) {
      newErrors.workingDays = "Select at least one working day";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    // Sort working days according to WORKING_DAYS sequence
    const sortedDays = WORKING_DAYS.filter((d) => workingDays.includes(d));

    // Map to backend format
    const payload = {
      workingDays: sortedDays,
      workingHours: sortedDays.map((d) => ({
        start: workingHours[d]?.from || "09:00",
        end: workingHours[d]?.to || "17:00",
      })),
      holidays: holidays.map((d) => format(d, "yyyy-MM-dd")),
    };

    onSave(payload);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(val) => !val && onClose()}>
      <DialogContent
        className="w-[95vw] !max-w-3xl mx-auto bg-card backdrop-blur-sm border border-border text-foreground max-h-[95vh] overflow-hidden flex flex-col p-0"
        showCloseButton={false}
      >
        <DialogHeader className="p-6 pb-0 relative">
          <DialogTitle className="text-2xl font-bold">
            Availability Check Configuration
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 h-8 w-8 hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Holidays Selection */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold">Holidays</Label>
            <div className="flex flex-wrap gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "justify-start text-left font-normal w-full sm:w-[240px]",
                      !holidays.length && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {holidays.length > 0
                      ? `${holidays.length} dates selected`
                      : "Select holidays"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="multiple"
                    selected={holidays}
                    onSelect={setHolidays}
                    disabled={(date) => date < new Date().setHours(0, 0, 0, 0)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {holidays.map((date, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 bg-muted text-foreground px-3 py-1.5 rounded-full text-sm font-medium border border-border shadow-sm group hover:bg-muted/80 transition-colors"
              >
                {format(date, "MMM dd, yyyy")}
                <X
                  className="h-3.5 w-3.5 cursor-pointer text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() =>
                    setHolidays(holidays.filter((_, idx) => idx !== i))
                  }
                />
              </div>
            ))}
          </div>

          <hr className="border-border/50" />

          {/* Working Schedule */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <Label className="text-lg font-semibold">Working Schedule</Label>
              {errors.workingDays && (
                <span className="text-destructive text-sm">
                  {errors.workingDays}
                </span>
              )}
            </div>

            <div className="space-y-4">
              {WORKING_DAYS.map((day) => {
                const isSelected = workingDays.includes(day);
                return (
                  <div
                    key={day}
                    className={cn(
                      "flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border gap-4 min-h-[84px]",
                      isSelected
                        ? "bg-primary/[0.02] border-primary/20 shadow-sm"
                        : "bg-muted/10 border-transparent opacity-60"
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-[140px] h-10">
                      <Checkbox
                        id={`day-${day}`}
                        checked={isSelected}
                        onCheckedChange={() => handleDayToggle(day)}
                        className="h-5 w-5"
                      />
                      <Label
                        htmlFor={`day-${day}`}
                        className="text-base font-semibold cursor-pointer capitalize"
                      >
                        {day}
                      </Label>
                    </div>

                    {isSelected && (
                      <div className="flex items-center gap-4 flex-wrap">
                        <div className="flex items-center gap-2 py-1">
                          <span className="text-sm text-muted-foreground font-medium">
                            From
                          </span>
                          <Input
                            type="time"
                            value={workingHours[day]?.from || "09:00"}
                            onChange={(e) =>
                              handleHourChange(day, "from", e.target.value)
                            }
                            className="w-32 bg-card/10 border-border text-foreground [color-scheme:dark] cursor-pointer h-10"
                            onFocus={(e) =>
                              e.target.showPicker && e.target.showPicker()
                            }
                            onClick={(e) =>
                              e.target.showPicker && e.target.showPicker()
                            }
                          />
                        </div>
                        <div className="flex items-center gap-2 py-1">
                          <span className="text-sm text-muted-foreground font-medium">
                            To
                          </span>
                          <Input
                            type="time"
                            value={workingHours[day]?.to || "17:00"}
                            onChange={(e) =>
                              handleHourChange(day, "to", e.target.value)
                            }
                            className="w-32 bg-card/10 border-border text-foreground [color-scheme:dark] cursor-pointer h-10"
                            onFocus={(e) =>
                              e.target.showPicker && e.target.showPicker()
                            }
                            onClick={(e) =>
                              e.target.showPicker && e.target.showPicker()
                            }
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <DialogFooter className="p-6 pt-2 border-t border-border/50 bg-muted/20">
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full sm:w-auto h-11"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="w-full sm:w-auto h-11 min-w-[120px]"
          >
            Save Configuration
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AvailabilityCheckModal;
