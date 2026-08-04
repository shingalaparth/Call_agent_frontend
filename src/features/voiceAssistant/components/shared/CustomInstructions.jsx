import SystemPrompt from "@/features/voiceAssistant/components/SystemPrompt";
import InputSchemaCard from "@/features/voiceAssistant/components/shared/InputSchemaCard";
import { extractVariableNames } from "@/features/voiceAssistant/utils/voiceAssistantHelpers";
import { useCallback } from "react";

// Custom hook for managing additional variables
const useAdditionalVariables = (extractVariablesFromText) => {
  const processVariables = useCallback(
    (systemPrompt, currentVariables = []) => {
      if (!systemPrompt) {
        return currentVariables.filter((v) => v.isDefault);
      }

      const extractedVariables = extractVariablesFromText(systemPrompt);
      const currentVariableKeys = currentVariables.map((v) => v.name);

      // Add new variables
      const updatedVariables = [...currentVariables];
      extractedVariables.forEach((varName) => {
        if (!currentVariableKeys.includes(varName)) {
          updatedVariables.push({
            name: varName,
            isRequired: false,
            isDefault: false,
          });
        }
      });

      // Filter out removed variables (only keep extracted + default)
      return updatedVariables.filter(
        (variable) => variable.isDefault || extractedVariables.includes(variable.name),
      );
    },
    [extractVariablesFromText],
  );

  return processVariables;
};

const CustomInstructions = ({
  systemPrompt,
  inputSchema = [],
  variableSchema = [],
  onFormChange,
  hideVariables = false,
  useVariableSchema = false,
}) => {
  const extractVariablesFromText = useCallback(extractVariableNames, []);
  const processVariables = useAdditionalVariables(extractVariablesFromText);

  const onSystemPromptChange = useCallback(
    (value) => {
      onFormChange("agent.systemPrompt", value);

      if (useVariableSchema) {
        const extractedNames = extractVariablesFromText(value);
        const currentNames = variableSchema.map((v) => v.name);
        const updated = [...variableSchema];
        extractedNames.forEach((name) => {
          if (!currentNames.includes(name)) {
            updated.push({ name, type: "string", description: "", isRequired: false });
          }
        });
        const filtered = updated.filter((v) => extractedNames.includes(v.name));
        onFormChange("variant.config.variableSchema", filtered);
      } else {
        const newVariables = processVariables(value, inputSchema);
        onFormChange("variant.config.inputSchema", newVariables);
      }
    },
    [processVariables, inputSchema, variableSchema, onFormChange, useVariableSchema, extractVariablesFromText],
  );

  return (
    <div className="grid gap-3">
      <SystemPrompt formData={{ system_prompt: systemPrompt }} onChange={onSystemPromptChange} />

      {!hideVariables && (
        <InputSchemaCard
          inputSchema={inputSchema}
          onChange={(updated) => onFormChange("variant.config.inputSchema", updated)}
        />
      )}
    </div>
  );
};

export default CustomInstructions;
