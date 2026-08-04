export const fromTool = (tool) => ({
  name: tool.name || "",
  description: tool.config?.description || "",
  method: tool.config?.method || "post",
  url: tool.config?.url || "",
});

export const fromToolExtras = (tool) => ({
  headers: tool.config?.headers || [],
  parameters: (tool.config?.body?.properties || []).map((p) => ({
    name: p.name || "",
    type: p.type || "string",
    description: p.description || "",
    required: (tool.config?.body?.required || []).includes(p.name),
    value: p.value ?? "",
    enum: p.enum || [],
  })),
});
