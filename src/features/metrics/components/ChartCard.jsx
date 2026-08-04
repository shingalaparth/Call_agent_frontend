import { Card, CardContent } from "@/shared/ui/card";

const ChartCard = ({ title, description, children }) => {
  return (
    <Card className="bg-card border border-border rounded-xl p-5 lg:p-6">
      <div className="mb-4">
        <div className="text-base font-semibold text-card-foreground">{title}</div>
        {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
      </div>
      <CardContent className="p-0">{children}</CardContent>
    </Card>
  );
};

export default ChartCard;
