import { LayoutTemplate } from "lucide-react";

const getButtons = (template) => {
  const comp = template?.components?.find((c) => c.type === "BUTTONS");
  return Array.isArray(comp?.buttons) ? comp.buttons : [];
};

const TemplateMessage = ({ template, message }) => {
  const buttons = getButtons(template);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="flex items-center gap-1.5 px-3 py-1.5 border-b border-border bg-muted">
        <LayoutTemplate className="w-3 h-3 text-muted-foreground" />
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Template
        </span>
      </div>

      {message && (
        <p className="px-3 py-2.5 text-sm whitespace-pre-wrap break-words text-foreground">
          {message}
        </p>
      )}

      {buttons.length > 0 && (
        <div className="border-t border-border divide-y divide-border">
          {buttons.map((btn, idx) => (
            <div
              key={idx}
              className="px-3 py-2 text-center text-sm font-medium text-primary"
            >
              {btn.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TemplateMessage;
