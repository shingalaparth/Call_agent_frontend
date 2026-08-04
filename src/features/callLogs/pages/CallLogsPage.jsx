import CallLogsTable from "@/features/callLogs/components/CallLogsTable";
import { useSearchParams } from "react-router-dom";

const CallLogsPage = () => {
  const [searchParams] = useSearchParams();
  const initialAssistantId = searchParams.get("assistant");

  return (
    <div className="h-full overflow-y-auto">
      <CallLogsTable initialAssistantId={initialAssistantId} />
    </div>
  );

};

export default CallLogsPage;
