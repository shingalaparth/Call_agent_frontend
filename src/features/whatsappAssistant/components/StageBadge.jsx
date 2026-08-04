import { getStageColor } from "@/features/whatsappAssistant/utils/constants";

const StageBadge = ({ stageName, stageList = [], className = "" }) => {
  const stageObj = stageList.find((s) => s.name === stageName);
  const c = getStageColor(stageObj ? stageObj.colorIndex : stageList.length);
  return (
    <span
      style={{ backgroundColor: c.bg, borderColor: c.border, color: c.text }}
      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium border flex-shrink-0 ${className}`}
    >
      <span
        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: c.solid }}
      />
      {stageName}
    </span>
  );
};

export default StageBadge;
