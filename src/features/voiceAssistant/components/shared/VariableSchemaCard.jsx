import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Checkbox } from "@/shared/ui/checkbox";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Separator } from "@/shared/ui/separator";
import { Braces, Plus, Trash2 } from "lucide-react";

const PROPERTY_TYPES = [
  { value: "string", label: "String" },
  { value: "number", label: "Number" },
  { value: "boolean", label: "Boolean" },
];

const emptyProperty = () => ({
  name: "",
  type: "string",
  description: "",
  isRequired: false,
});

/**
 * variableSchema is stored as a flat array in the form:
 * [{ name, type, description, isRequired }]
 *
 * The buildPayload converts this to the API shape:
 * { properties: { [name]: { type, description } }, required: [...] }
 */
const VariableSchemaCard = ({ variableSchema = [], onChange }) => {
  const handleAdd = () => {
    onChange([...variableSchema, emptyProperty()]);
  };

  const handleRemove = (index) => {
    onChange(variableSchema.filter((_, i) => i !== index));
  };

  const handleChange = (index, field, value) => {
    onChange(
      variableSchema.map((prop, i) =>
        i === index ? { ...prop, [field]: value } : prop,
      ),
    );
  };

  return (
    <Card className="overflow-hidden rounded-lg py-0 gap-0">
      <CardHeader className="flex flex-row items-center justify-between bg-muted/50 px-3.5 py-2 space-y-0">
        <div className="flex items-center gap-2">
          <Braces className="h-3.5 w-3.5 text-muted-foreground" />
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Variable Schema
          </CardTitle>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-muted-foreground hover:text-foreground"
          onClick={handleAdd}
        >
          <Plus className="h-3.5 w-3.5" />
        </Button>
      </CardHeader>

      <CardContent className="p-0">
        {variableSchema.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 px-4 py-6 text-center">
            <Braces className="h-6 w-6 text-muted-foreground/40" />
            <p className="text-xs text-muted-foreground">
              No properties yet.{" "}
              <button
                type="button"
                className="underline underline-offset-2 hover:text-foreground transition-colors"
                onClick={handleAdd}
              >
                Add one
              </button>
            </p>
          </div>
        ) : (
          variableSchema.map((prop, i) => (
            <div key={i}>
              <div className="flex flex-col gap-2 px-3.5 py-3">
                {/* Row 1: name + type + delete */}
                <div className="flex items-center gap-2">
                  <Input
                    value={prop.name}
                    onChange={(e) => {
                      const sanitized = e.target.value.replace(/[^A-Za-z0-9_]/g, "");
                      handleChange(i, "name", sanitized);
                    }}
                    placeholder="property_name"
                    className="h-9 flex-1 font-mono text-xs"
                  />
                  <Select
                    value={prop.type}
                    onValueChange={(val) => handleChange(i, "type", val)}
                  >
                    <SelectTrigger className="h-7 w-28 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PROPERTY_TYPES.map((t) => (
                        <SelectItem
                          key={t.value}
                          value={t.value}
                          className="text-xs"
                        >
                          {t.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive"
                    onClick={() => handleRemove(i)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>

                {/* Row 2: description */}
                <Textarea
                  value={prop.description}
                  onChange={(e) =>
                    handleChange(i, "description", e.target.value)
                  }
                  placeholder="Description"
                  rows={2}
                  className="text-xs"
                />

                {/* Row 3: required toggle */}
                <label className="flex cursor-pointer items-center gap-2 select-none">
                  <Checkbox
                    checked={prop.isRequired}
                    onCheckedChange={(checked) =>
                      handleChange(i, "isRequired", !!checked)
                    }
                  />
                  <span className="text-xs text-muted-foreground">
                    Required
                  </span>
                </label>
              </div>
              {i < variableSchema.length - 1 && <Separator />}
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default VariableSchemaCard;
