import InputField from "@/shared/components/InputField";

const InputSchemaFields = ({ inputSchema = [], values = {}, onChange }) => {
  if (!inputSchema || inputSchema.length === 0) return null;

  return (
    <div className="grid grid-cols-2 gap-2">
      {inputSchema.filter((variable) => variable?.name).map((variable) => (
        <div key={variable.name}>
          <InputField
            placeholder={`Enter ${variable.name}`}
            label={variable.name}
            value={values[variable.name] || ""}
            required={variable.isRequired}
            onChange={(e) => onChange(variable.name, e.target.value)}
            className="h-9 text-sm bg-background"
          />
        </div>
      ))}
    </div>
  );
};

export default InputSchemaFields;
