import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Plus } from "lucide-react";
import { IoTrash } from "react-icons/io5";

// Strip anything that isn't a valid RFC 7230 header token character
const stripInvalidHeaderChars = (val) =>
  val.replace(/[^a-zA-Z0-9!#$%&'*+\-.^_`|~]/g, "");

const HeadersEditor = ({ value = [], onChange }) => {
  const addRow = () => onChange([...value, { key: "", value: "" }]);

  const removeRow = (i) => onChange(value.filter((_, idx) => idx !== i));

  const updateKey = (i, raw) =>
    onChange(
      value.map((row, idx) =>
        idx === i ? { ...row, key: stripInvalidHeaderChars(raw) } : row,
      ),
    );

  const updateValue = (i, val) =>
    onChange(
      value.map((row, idx) => (idx === i ? { ...row, value: val } : row)),
    );

  return (
    <div className="space-y-2">
      {value.map((row, i) => (
        <div key={i} className="flex items-center gap-2">
          <Input
            placeholder="Key"
            value={row.key}
            onChange={(e) => updateKey(i, e.target.value)}
            className="flex-1"
          />
          <Input
            placeholder="Value"
            value={row.value}
            onChange={(e) => updateValue(i, e.target.value)}
            className="flex-1"
          />
          <Button
            type="button"
            variant="destructive"
            size="sm"
            className="h-9 w-9 p-0 flex-shrink-0"
            onClick={() => removeRow(i)}
          >
            <IoTrash className="w-4 h-4" />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-full"
        onClick={addRow}
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Header
      </Button>
    </div>
  );
};

export default HeadersEditor;
