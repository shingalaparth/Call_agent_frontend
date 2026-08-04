import { RefreshCw } from "lucide-react";
import { useState } from "react";

const RefreshButton = ({ onRefresh, title = "Refresh" }) => {
  const [refreshing, setRefreshing] = useState(false);

  const handleClick = async () => {
    setRefreshing(true);
    await onRefresh();
    setRefreshing(false);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={refreshing}
      title={title}
      className="w-8 h-8 rounded-lg flex items-center justify-center border border-border bg-muted text-muted-foreground hover:bg-accent transition-colors disabled:opacity-50"
    >
      <RefreshCw
        className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
      />
    </button>
  );
};

export default RefreshButton;
