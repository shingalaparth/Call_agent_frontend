import { Textarea } from "@/shared/ui/textarea";

const AutoResizeTextarea = ({ value, onChange, placeholder }) => {
  return (
    <Textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="border-none w-full resize-none overflow-hidden leading-relaxed focus-visible:ring-0"
      style={{ fieldSizing: "content" }}
    />
  );
};

export default AutoResizeTextarea;
