import { SectionCard } from "@/shared/components/Section";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { BookOpen, Info, Plus, X } from "lucide-react";

const KnowledgeBase = ({
  faqRows,
  onFaqRowsChange,
  addFaq,
  removeFaq,
  updateFaq,
}) => {
  
  const handleAddFaq = addFaq
    ? addFaq
    : () => onFaqRowsChange([...faqRows, { question: "", answer: "" }]);

  const handleRemoveFaq = removeFaq
    ? removeFaq
    : (index) => onFaqRowsChange(faqRows.filter((_, i) => i !== index));

  const handleUpdateFaq = updateFaq
    ? updateFaq
    : (index, field, value) =>
        onFaqRowsChange(
          faqRows.map((row, i) =>
            i === index ? { ...row, [field]: value } : row,
          ),
        );

  return (
    <SectionCard
      title="Knowledge & FAQs"
      description="Add FAQs to help your assistant answer common questions on calls."
      icon={<BookOpen className="h-5 w-5 text-primary" />}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
            FAQs
            <ShowToolTip
              tooltipContent="Common questions and answers your assistant can use on calls."
              side="right"
            >
              <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help" />
            </ShowToolTip>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={handleAddFaq}
            className="gap-1.5"
          >
            <Plus className="h-4 w-4" />
            Add question
          </Button>
        </div>
        <div className="space-y-3">
          {faqRows.map((row, index) => (
            <div
              key={index}
              className="rounded-xl border border-border bg-muted/30 p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  FAQ {index + 1}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveFaq(index)}
                  className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <Input
                className="h-11 text-sm"
                placeholder="Question"
                value={row.question || ""}
                onChange={(e) =>
                  handleUpdateFaq(index, "question", e.target.value)
                }
              />
              <Input
                className="h-11 text-sm"
                placeholder="Answer"
                value={row.answer || ""}
                onChange={(e) =>
                  handleUpdateFaq(index, "answer", e.target.value)
                }
              />
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
};

export default KnowledgeBase;
