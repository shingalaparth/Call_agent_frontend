import { useState } from "react";
import { useSelector } from "react-redux";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Plus, X } from "lucide-react";
import { Label } from "@/shared/ui/label";

export const StructureDataFilter = ({
  filters,
  onFilterChange,
  label = "Structured Filters :",
}) => {
  const { callFilters: { structureData = {} } = {} } = useSelector(
    (state) => state.campaign || {}
  );

  const currentFilters = filters.structureFilters || [];

  const [isFieldDropdownOpen, setIsFieldDropdownOpen] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const [isTypeDropdownOpen, setIsTypeDropdownOpen] = useState(false);
  const [isValueDropdownOpen, setIsValueDropdownOpen] = useState(false);

  const handleAddFilterClick = () => {
    setIsFieldDropdownOpen(true);
    setIsTypeDropdownOpen(false);
    setIsValueDropdownOpen(false);
    setActiveField(null);
  };

  const handleFieldSelect = (fieldName, fieldDef) => {
    // Prevent selecting same field twice
    const isFieldDuplicate = currentFilters.some((f) => f.field === fieldName);
    if (isFieldDuplicate) {
      setIsFieldDropdownOpen(false);
      return;
    }

    const types = fieldDef.type || ["string"];
    const enums = fieldDef.enum || [];

    setIsFieldDropdownOpen(false);

    // If multiple types, show type selection first
    if (types.length > 1) {
      setActiveField({ name: fieldName, types, enum: enums });
      setIsTypeDropdownOpen(true);
    } else {
      // Directly go to value selection
      setActiveField({
        name: fieldName,
        type: types[0],
        enum: enums,
      });
      setIsValueDropdownOpen(true);
    }
  };

  const handleTypeSelect = (type) => {
    if (!activeField) return;
    setIsTypeDropdownOpen(false);
    setActiveField({ ...activeField, type });
    setIsValueDropdownOpen(true);
  };

  const handleValueSelect = (value) => {
    if (!activeField) return;

    const { type } = activeField;
    let parsedValue = value;

    if (type === "number") parsedValue = Number(value);
    else if (type === "boolean") parsedValue = value === "true";

    // Prevent duplicate filters (field + value)
    const isDuplicate = currentFilters.some(
      (f) =>
        f.field === activeField.name && String(f.value) === String(parsedValue)
    );
    if (isDuplicate) {
      setActiveField(null);
      setIsValueDropdownOpen(false);
      return;
    }

    const newFilter = { field: activeField.name, value: parsedValue };
    onFilterChange("structureFilters", [...currentFilters, newFilter]);
    setActiveField(null);
    setIsValueDropdownOpen(false);
  };

  const handleRemoveFilter = (index) => {
    const updated = currentFilters.filter((_, i) => i !== index);
    onFilterChange("structureFilters", updated);
  };

  // Render value dropdown/input
  const renderValueSelect = () => {
    if (!activeField || !activeField.type) return null;
    const { type, enum: enumOptions = [] } = activeField;

    // ENUM / BOOLEAN
    if (type === "boolean" || (type === "string" && enumOptions.length > 0)) {
      const options = type === "boolean" ? ["true", "false"] : enumOptions;

      return (
        <DropdownMenu
          open={isValueDropdownOpen}
          onOpenChange={(open) => {
            setIsValueDropdownOpen(open);
            if (!open && activeField) {
              // User clicked outside without choosing value
              setActiveField(null);
            }
          }}
        >
          <DropdownMenuTrigger asChild>
            <Button
              size="sm"
              variant="outline"
              className="text-sm h-8 px-3 rounded-full"
            >
              Select {activeField.name}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-[200px] max-h-[300px] overflow-y-auto"
          >
            {options.map((opt) => (
              <DropdownMenuItem
                key={opt}
                onClick={() => handleValueSelect(opt)}
              >
                {opt}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    // TEXT / NUMBER → input in dropdown
    return (
      <DropdownMenu
        open={isValueDropdownOpen}
        onOpenChange={(open) => {
          setIsValueDropdownOpen(open);
          if (!open && activeField) {
            setActiveField(null); // cancel flow on click outside
          }
        }}
      >
        <DropdownMenuTrigger asChild>
          <Button
            size="sm"
            variant="outline"
            className="text-sm h-8 px-3 rounded-full"
          >
            Enter {activeField.name}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-[200px]">
          <div className="p-2">
            <input
              autoFocus
              type={type === "number" ? "number" : "text"}
              placeholder={`Enter ${activeField.name}`}
              onBlur={(e) => {
                const val = e.target.value.trim();
                if (val) handleValueSelect(val);
                else {
                  setActiveField(null);
                  setIsValueDropdownOpen(false);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target.value.trim()) {
                  handleValueSelect(e.target.value.trim());
                }
                if (e.key === "Escape") {
                  setActiveField(null);
                  setIsValueDropdownOpen(false);
                }
              }}
              className="w-full border border-input rounded-md px-2 py-1 text-sm 
                         focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex flex-wrap items-center gap-2">
        {/* Active filter chips */}
        {currentFilters.map((f, i) => (
          <div
            key={`${f.field}-${i}`}
            className="flex items-center gap-1 bg-transparent border border-border rounded-full px-3 py-1 text-sm"
          >
            <span>
              {f.field}: <span className="font-medium">{String(f.value)}</span>
            </span>
            <button
              type="button"
              onClick={() => handleRemoveFilter(i)}
              className="text-muted-foreground hover:text-destructive"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}

        {/* Field dropdown */}
        <DropdownMenu
          open={isFieldDropdownOpen}
          onOpenChange={(open) => {
            setIsFieldDropdownOpen(open);
            if (!open && !activeField) {
              // close cleanly
            }
          }}
        >
          <DropdownMenuTrigger asChild>
            <Button
              size="sm"
              variant="outline"
              className="text-sm h-8 px-3 rounded-full"
              onClick={handleAddFilterClick}
              disabled={
                !structureData ||
                Object.keys(structureData).length === 0 ||
                activeField
              }
            >
              <Plus className="w-4 h-4" /> Add filter
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-[200px] max-h-[300px] overflow-y-auto"
          >
            {Object.entries(structureData).map(([name, def]) => (
              <DropdownMenuItem
                key={name}
                onClick={() => handleFieldSelect(name, def)}
              >
                {name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Type Dropdown (if needed) */}
        {isTypeDropdownOpen && activeField?.types?.length > 1 && (
          <DropdownMenu
            open={isTypeDropdownOpen}
            onOpenChange={(open) => {
              setIsTypeDropdownOpen(open);
              if (!open && activeField) {
                setActiveField(null); // cancel flow
              }
            }}
          >
            <DropdownMenuTrigger asChild>
              <Button
                size="sm"
                variant="outline"
                className="text-sm h-8 px-3 rounded-full"
              >
                Select type
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="w-[180px] max-h-[300px] overflow-y-auto"
            >
              {activeField.types.map((t) => (
                <DropdownMenuItem key={t} onClick={() => handleTypeSelect(t)}>
                  {t}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {/* Value Dropdown/Input */}
        {activeField && !isTypeDropdownOpen && renderValueSelect()}
      </div>
    </div>
  );
};
