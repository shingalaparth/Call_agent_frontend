import AutoResizeTextarea from "@/shared/components/AutoResizeTextarea";
import { Button } from "@/shared/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

const SystemPrompt = ({ formData, onChange }) => {
  const [promptFields, setPromptFields] = useState([{ label: "", content: "" }]);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [editingLabelIndex, setEditingLabelIndex] = useState(null); // 👈 track which label is being edited
  const [tempLabel, setTempLabel] = useState(""); // 👈 temp storage for label input

  // Parse + convert functions unchanged
  const parseSystemPrompt = (systemPromptString) => {
    if (!systemPromptString || typeof systemPromptString !== "string") return [];

    // 🚀 Normalize excessive empty lines
    systemPromptString = systemPromptString.replace(/\n{3,}/g, "\n\n");

    const lines = systemPromptString.split(/\r?\n/);
    const sections = [];
    let currentSection = null;

    const finalizeSection = () => {
      if (currentSection) {
        currentSection.content = currentSection.content.join("\n").trim();
        sections.push(currentSection);
        currentSection = null;
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmedLine = line.trim();

      if (trimmedLine.startsWith("[") && trimmedLine.endsWith("]")) {
        finalizeSection();
        const label = trimmedLine.slice(1, -1).trim();
        currentSection = { label, content: [] };
      } else {
        if (currentSection) {
          currentSection.content.push(line);
        } else {
          if (trimmedLine) {
            currentSection = { label: "Instructions", content: [line] };
          }
        }
      }
    }
    finalizeSection();

    return sections;
  };

  const convertFieldsToString = (fields) =>
    fields
      .filter((f) => f.label && f.label.trim())
      .map((f) => `[${f.label.trim()}]\n${f.content?.trim() || ""}`)
      .join("\n\n");

  // sync from parent
  useEffect(() => {
    if (!formData?.system_prompt) {
      setPromptFields([]);
      return;
    }
    const parsed = parseSystemPrompt(formData.system_prompt);
    setPromptFields((prev) => {
      const prevStr = convertFieldsToString(prev);
      const currentStr = formData.system_prompt;
      if (prevStr.trim() !== currentStr.trim()) return parsed;
      return prev;
    });
  }, [formData?.system_prompt]);

  const updateParent = (fields) => onChange(convertFieldsToString(fields));

  const handleContentChange = (index, newContent) => {
    const updated = [...promptFields];
    updated[index].content = newContent;
    setPromptFields(updated);
    updateParent(updated);
  };

  const finalizeLabel = (index) => {
    const trimmed = tempLabel.trim();

    // 👇 If label is empty, remove that section
    if (!trimmed) {
      const updated = promptFields.filter((_, i) => i !== index);
      setPromptFields(updated);
      setEditingLabelIndex(null);
      setTempLabel("");
      updateParent(updated);
      return;
    }

    // Normal flow (finalize label)
    const updated = [...promptFields];
    updated[index].label = trimmed;
    setPromptFields(updated);
    setEditingLabelIndex(null);
    setTempLabel("");
    updateParent(updated);
  };

  const addSection = (afterIndex = null) => {
    const newSection = { label: "", content: "" };
    const updated = [...promptFields];
    const newIndex = afterIndex !== null ? afterIndex + 1 : updated.length;
    updated.splice(newIndex, 0, newSection);
    setPromptFields(updated);
    setEditingLabelIndex(newIndex); // 👈 immediately enable editing mode
    setTempLabel("");
  };

  const removeSection = (index) => {
    const updated = promptFields.filter((_, i) => i !== index);
    setPromptFields(updated);
    updateParent(updated);
  };

  return (
    <div className="space-y-4">
      {promptFields.length === 0 && (
        <div className="text-center py-8 border-2 border-dashed border-muted-foreground/25 rounded-lg">
          <p className="text-muted-foreground mb-4">No sections added yet</p>
          <Button type="button" variant="outline" onClick={() => addSection()}>
            <Plus className="h-3.5 w-3.5" />
            Add First Section
          </Button>
        </div>
      )}

      {promptFields.map((item, index) => (
        <div
          key={`${item.label || "new"}-${index}`}
          className="relative"
          role="group"
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <div className="flex items-center justify-between mb-1">
            {editingLabelIndex === index ? (
              <input
                autoFocus
                value={tempLabel}
                onChange={(e) => setTempLabel(e.target.value)}
                onBlur={() => finalizeLabel(index)}
                onKeyDown={(e) => e.key === "Enter" && finalizeLabel(index)}
                className="bg-transparent border-none outline-none font-medium text-sm text-foreground w-auto"
                placeholder="Type section name..."
              />
            ) : (
              <span className="font-medium text-sm truncate" title={item.label || "New Section"}>
                {item.label || "Unnamed Section"}
              </span>
            )}

            {item.label.trim() && hoveredIndex === index && (
              <div className="absolute -top-0.5 right-0  flex gap-1.5 items-center">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => addSection(index)}
                  className="h-6 px-2 text-xs hover:bg-transparent!"
                >
                  <Plus className="h-3 w-3" /> Add After
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeSection(index)}
                  title="Remove section"
                  className="h-6 w-6 p-0 text-destructive hover:text-destructive hover:bg-transparent!"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            )}
          </div>
          <AutoResizeTextarea
            value={item.content}
            onChange={(e) => handleContentChange(index, e.target.value)}
            placeholder={`Enter content for ${item.label.trim() || "new section"}...`}
            disabled={!item.label.trim()}
          />
        </div>
      ))}
    </div>
  );
};

export default SystemPrompt;
