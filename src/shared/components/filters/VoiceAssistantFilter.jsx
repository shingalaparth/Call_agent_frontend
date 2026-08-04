import { routes } from "@/app/routes/paths";
import { fetchVoiceAssistantListAPI } from "@/features/voiceAssistant/store/voiceAssistantSlice";
import { Label } from "@/shared/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Bot } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

const VoiceAssistantFilter = ({
  filters,
  onFilterChange,
  label = "Assistant",
}) => {
  const dispatch = useDispatch();
  const location = useLocation();

  const { voiceAssistantList } = useSelector((state) => state.voiceAssistant);

  const handleAssistantChange = (value) => {
    onFilterChange("assistant", value);
  };

  useEffect(() => {
    const isSandbox = location.pathname === routes.public.voiceAssistantSandbox;

    let payload;

    if (isSandbox) {
      payload = {
        select: {
          "agent.systemPrompt": 1,
          name: 1,
        },
      };
    }

    dispatch(fetchVoiceAssistantListAPI(payload));
  }, [dispatch, location.pathname]);

  return (
    <div className="space-y-2 w-full">
      <Label>{label}</Label>
      <div className="flex items-center gap-2 w-full">
        <Select
          value={filters.assistant || ""}
          onValueChange={handleAssistantChange}
        >
          <SelectTrigger
            id="assistant-filter"
            className="w-full cursor-pointer truncate"
          >
            <Bot className="h-4 w-4 text-muted-foreground shrink-0" />
            <div className="flex-1 text-left truncate">
              <SelectValue
                placeholder={
                  voiceAssistantList?.loading
                    ? "Loading assistants..."
                    : voiceAssistantList?.data?.length
                    ? "Select an assistant"
                    : "No assistants available"
                }
              />
            </div>
          </SelectTrigger>

          <SelectContent>
            {voiceAssistantList?.loading ? (
              <SelectItem disabled value="loading">
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-foreground"></div>
                  Loading...
                </div>
              </SelectItem>
            ) : voiceAssistantList?.data?.length ? (
              voiceAssistantList.data.map((assistant) => (
                <SelectItem key={assistant._id} value={assistant._id}>
                  {assistant.name}
                </SelectItem>
              ))
            ) : (
              <SelectItem disabled value="no-assistants">
                No assistants available
              </SelectItem>
            )}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default VoiceAssistantFilter;
