import { useState, useEffect } from "react";
import { SectionCard } from "@/shared/components/Section";
import { Label } from "@/shared/ui/label";
import { Switch } from "@/shared/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Textarea } from "@/shared/ui/textarea";
import InputField from "@/shared/components/InputField";
import { Button } from "@/shared/ui/button";
import { Database, Plus } from "lucide-react";
import { IoTrash } from "react-icons/io5";
import { STRUCTURED_DATA_TYPE } from "@/features/voiceAssistant/utils/types";

const CallInsightPlan = ({ callInsightPlan, onChange }) => {
  const [plan, setPlan] = useState([]);

  useEffect(() => {
    setPlan(callInsightPlan || []);
  }, [callInsightPlan]);

  const addField = () => {
    const updated = [
      ...plan,
      {
        key: `field_${plan.length + 1}`,
        type: STRUCTURED_DATA_TYPE.string,
        description: "",
        enum: [],
        required: false,
      },
    ];
    setPlan(updated);
    onChange(updated);
  };

  const removeField = (index) => {
    const updated = plan.filter((_, i) => i !== index);
    setPlan(updated);
    onChange(updated);
  };

  const updateField = (index, field, value) => {
    const updated = plan.map((item, i) =>
      i === index ? { ...item, [field]: value } : item,
    );
    setPlan(updated);
    onChange(updated);
  };

  return (
    <SectionCard
      title="Call Insight Plan"
      description="Define structured data fields to extract from each call"
      icon={<Database className="w-9 h-9 text-primary" />}
    >
      <div className="space-y-4">
        {plan.map((item, index) => (
          <div
            key={index}
            className="border border-border/50 rounded-lg p-4 bg-muted/20"
          >
            <div className="flex items-center justify-end mb-4">
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={() => removeField(index)}
                className="h-8 w-8 p-0"
                aria-label={`Remove field ${item.key}`}
              >
                <IoTrash className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="w-full">
                <Label className="text-sm sm:text-base font-medium text-foreground mb-2 block">
                  Field Name
                </Label>
                <InputField
                  placeholder="Enter field name"
                  value={item.key}
                  onChange={(e) =>
                    updateField(
                      index,
                      "key",
                      e.target.value.replace(/[^A-Za-z0-9_]/g, ""),
                    )
                  }
                  className="h-14 text-base"
                />
              </div>

              <div className="w-full">
                <Label className="text-sm sm:text-base font-medium text-foreground mb-2 block">
                  Field Type
                </Label>
                <Select
                  value={item.type}
                  onValueChange={(value) => {
                    const updated = plan.map((it, i) => {
                      if (i !== index) return it;
                      const next = { ...it, type: value };
                      if (value !== STRUCTURED_DATA_TYPE.string)
                        delete next.enum;
                      return next;
                    });
                    setPlan(updated);
                    onChange(updated);
                  }}
                >
                  <SelectTrigger className="w-full min-h-[3.5rem] px-4 py-3 bg-input border-border text-foreground text-base focus:border-ring placeholder:text-muted-foreground">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border text-popover-foreground">
                    <SelectItem value={STRUCTURED_DATA_TYPE.string}>
                      String
                    </SelectItem>
                    <SelectItem value={STRUCTURED_DATA_TYPE.boolean}>
                      Boolean
                    </SelectItem>
                    <SelectItem value={STRUCTURED_DATA_TYPE.number}>
                      Number
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center sm:mt-6 sm:shrink-0">
                <div className="flex items-center h-[3.5rem] gap-2">
                  <Switch
                    id={`required-switch-${index}`}
                    checked={item.required || false}
                    onCheckedChange={(checked) =>
                      updateField(index, "required", checked)
                    }
                  />
                  <Label
                    htmlFor={`required-switch-${index}`}
                    className="text-sm font-medium text-foreground"
                  >
                    Required
                  </Label>
                </div>
              </div>
            </div>

            {item.type === STRUCTURED_DATA_TYPE.string && (
              <div>
                <div className="flex items-center justify-end mb-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      updateField(index, "enum", [...(item.enum || []), ""])
                    }
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Enum
                  </Button>
                </div>
                <div className="space-y-2 mb-4">
                  {item.enum?.length > 0 &&
                    item.enum.map((enumValue, enumIndex) => (
                      <div key={enumIndex} className="flex items-center gap-2">
                        <div className="w-full">
                          <InputField
                            placeholder="Enter enum value"
                            value={enumValue}
                            onChange={(e) => {
                              const updated = [...item.enum];
                              updated[enumIndex] = e.target.value;
                              updateField(index, "enum", updated);
                            }}
                            className="h-10 text-sm"
                          />
                        </div>
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() =>
                            updateField(
                              index,
                              "enum",
                              item.enum.filter((_, i) => i !== enumIndex),
                            )
                          }
                          className="h-10 w-10 p-0"
                        >
                          <IoTrash className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                </div>
              </div>
            )}

            <div>
              <Label className="text-sm sm:text-base font-medium text-foreground mb-2 block">
                Field Description
              </Label>
              <Textarea
                placeholder="Enter field description"
                value={item.description}
                onChange={(e) =>
                  updateField(index, "description", e.target.value)
                }
                rows={3}
                className="resize-none"
              />
            </div>
          </div>
        ))}

        <Button
          type="button"
          onClick={addField}
          variant="outline"
          size="sm"
          className="w-full h-12"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Field
        </Button>
      </div>
    </SectionCard>
  );
};

export default CallInsightPlan;
