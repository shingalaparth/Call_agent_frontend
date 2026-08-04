import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Switch } from "@/shared/ui/switch";
import { Plus } from "lucide-react";
import { IoTrash } from "react-icons/io5";

const EMPTY_PARAM = {
  name: "",
  type: "string",
  description: "",
  required: false,
  value: "",
  enum: [],
};

const ParametersEditor = ({ value = [], onChange }) => {
  const addParam = () => onChange([...value, { ...EMPTY_PARAM }]);

  const removeParam = (i) => onChange(value.filter((_, idx) => idx !== i));

  const updateParam = (i, field, val) =>
    onChange(
      value.map((p, idx) => {
        if (idx !== i) return p;
        const updated = { ...p, [field]: val };
        if (field === "type") {
          updated.value = "";
          if (val !== "string") updated.enum = [];
        }
        return updated;
      }),
    );

  const addEnumRow = (i) =>
    onChange(
      value.map((p, idx) =>
        idx === i ? { ...p, enum: [...(p.enum || []), ""] } : p,
      ),
    );

  const updateEnum = (paramIdx, enumIdx, val) =>
    onChange(
      value.map((p, idx) => {
        if (idx !== paramIdx) return p;
        const updated = [...(p.enum || [])];
        updated[enumIdx] = val;
        return { ...p, enum: updated };
      }),
    );

  const removeEnum = (paramIdx, enumIdx) =>
    onChange(
      value.map((p, idx) =>
        idx !== paramIdx
          ? p
          : { ...p, enum: (p.enum || []).filter((_, ei) => ei !== enumIdx) },
      ),
    );

  return (
    <div className="space-y-3">
      {value.map((param, i) => (
        <div
          key={i}
          className="border border-border/50 rounded-lg p-4 bg-muted/20"
        >
          <div className="flex items-center justify-end mb-4">
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() => removeParam(i)}
              className="h-8 w-8 p-0"
            >
              <IoTrash className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="w-full">
              <Label className="text-sm font-medium mb-2 block">Name</Label>
              <Input
                placeholder="e.g. email"
                value={param.name}
                onChange={(e) =>
                  updateParam(
                    i,
                    "name",
                    e.target.value.replace(/[^A-Za-z0-9_]/g, ""),
                  )
                }
              />
            </div>

            <div className="w-full">
              <Label className="text-sm font-medium mb-2 block">Type</Label>
              <Select
                value={param.type}
                onValueChange={(v) => updateParam(i, "type", v)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="string">String</SelectItem>
                  <SelectItem value="number">Number</SelectItem>
                  <SelectItem value="boolean">Boolean</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center sm:mt-6 sm:shrink-0">
              <div className="flex items-center gap-2">
                <Switch
                  id={`required-${i}`}
                  checked={param.required || false}
                  onCheckedChange={(v) => updateParam(i, "required", v)}
                />
                <Label
                  htmlFor={`required-${i}`}
                  className="text-sm font-medium"
                >
                  Required
                </Label>
              </div>
            </div>
          </div>

          {param.type === "string" && (
            <div className="mb-4">
              <div className="flex items-center justify-end mb-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => addEnumRow(i)}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Enum
                </Button>
              </div>
              {param.enum?.length > 0 && (
                <div className="space-y-2">
                  {param.enum.map((val, ei) => (
                    <div key={ei} className="flex items-center gap-2">
                      <Input
                        placeholder="Allowed value"
                        value={val}
                        onChange={(e) => updateEnum(i, ei, e.target.value)}
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="h-9 w-9 p-0 flex-shrink-0"
                        onClick={() => removeEnum(i, ei)}
                      >
                        <IoTrash className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="mb-4">
            <Label className="text-sm font-medium mb-2 block">
              Description
            </Label>
            <Input
              placeholder="What this param means. AI uses this to fill the value"
              value={param.description}
              onChange={(e) => updateParam(i, "description", e.target.value)}
            />
          </div>

          <div>
            <Label className="text-sm font-medium mb-1 block">Value</Label>
            {param.type === "boolean" ? (
              <Select
                value={param.value || ""}
                onValueChange={(v) => updateParam(i, "value", v)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select value" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="true">true</SelectItem>
                  <SelectItem value="false">false</SelectItem>
                </SelectContent>
              </Select>
            ) : (
              <Input
                type={param.type === "number" ? "number" : "text"}
                placeholder={
                  param.type === "number" ? "e.g. 42" : "e.g. voice-agent"
                }
                value={param.value || ""}
                onChange={(e) => updateParam(i, "value", e.target.value)}
              />
            )}
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-full h-10"
        onClick={addParam}
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Parameter
      </Button>
    </div>
  );
};

export default ParametersEditor;
