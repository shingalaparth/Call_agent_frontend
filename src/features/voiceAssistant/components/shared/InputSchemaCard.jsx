import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Checkbox } from "@/shared/ui/checkbox";
import { Separator } from "@/shared/ui/separator";
import { Variable } from "lucide-react";

const InputSchemaCard = ({ inputSchema = [], onChange, readOnly = false }) => {
  if (!inputSchema.length) return null;

  const handleToggle = (index, checked) => {
    const updated = inputSchema.map((v, i) => (i === index ? { ...v, isRequired: !!checked } : v));
    onChange(updated);
  };

  return (
    <Card className="overflow-hidden rounded-lg py-0 gap-0">
      <CardHeader className="flex flex-row items-center justify-between bg-muted/50 px-3.5 py-2 space-y-0">
        <div className="flex items-center gap-2">
          <Variable className="h-3.5 w-3.5 text-muted-foreground" />
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Variables
          </CardTitle>
        </div>
        <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          Required
        </span>
      </CardHeader>
      <CardContent className="p-0">
        {inputSchema.map((v, i) => (
          <div key={i}>
            <div className="flex items-center justify-between px-3.5 py-1.5 transition-colors hover:bg-muted/50">
              <span className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-xs font-medium text-foreground">
                {v.name}
              </span>
              <Checkbox
                checked={v.isRequired}
                disabled={readOnly}
                aria-label="Required"
                onCheckedChange={(checked) => handleToggle(i, checked)}
              />
            </div>
            {i < inputSchema.length - 1 && <Separator />}
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default InputSchemaCard;
