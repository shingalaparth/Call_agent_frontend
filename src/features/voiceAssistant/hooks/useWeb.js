import { useEffect, useState } from "react";
import { ERROR_MESSAGE } from "@/features/voiceAssistant/utils/constants";
// NOTE: This `@mirai-minds/voice` package MUST NOT BE REMOVED OR RENAMED. 
// It is the official SDK library published to the public internet by the original developers 
// that powers the actual voice calls in the browser widget. If you remove it, calls will break.
import { Vapi, Custom } from "@mirai-minds/voice";
import { useCallEvents } from "@/features/voiceAssistant/hooks/useCallEvents";
import toast from "@/shared/utils/toast";
import { axiosApi } from "@/shared/utils/axios";

const VAPI_KEY = import.meta.env.VITE_REACT_APP_VAPI_PUBLIC_API_KEY || "";
const ANANTA_VOICE_URL = import.meta.env.VITE_REACT_APP_ANANTA_VOICE_URL || "";

const useWeb = ({
  data,
  isLoading,
  vapiAssistantId,
  handleClose = () => {},
  variableValues = {}, // New prop
}) => {
  const [call, setCall] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isActive, setIsActive] = useState(false);
  const [current, setCurrent] = useState({});
  const [transcripts, setTranscripts] = useState([]);

  const workspace = window.localStorage?.getItem("workspace");

  useCallEvents({ call, setLoading, setIsActive, setTranscripts, setCurrent });

  useEffect(() => {
    setLoading(false);

    if (data?.backend === "custom") {
      setCall(new Custom(ANANTA_VOICE_URL, { workspace }));
    } else {
      setCall(new Vapi(VAPI_KEY));
    }

    return () => call?.removeAllListeners();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleReset = () => {
    setIsActive(false);
    setTranscripts([]);
  };

  const startCall = async () => {
    if (!call) {
      toast.error(ERROR_MESSAGE);
      return;
    }

    if (!data || isLoading) {
      toast.error("Assistant details are still loading. Please wait.");
      return;
    }

    try {
      setLoading(true);

      const assistantId =
        data?.backend === "custom" ? data?._id : vapiAssistantId;

      const payload = {
        assistant_id: data?._id,
        variableValues, // Include in payload
      };

      const response = await axiosApi.post("v1/admin/assistant/call", payload);

      const metadata = response?.data?.data;
      const callOverrides = response?.data?.call_overrides;

      await call.start(assistantId, { ...callOverrides, metadata });
    } catch (error) {
      setLoading(false);
      const msg = error?.response?.data?.message ?? ERROR_MESSAGE;
      toast.error(msg);
      console.error("Error starting Vapi call:", error);
    }
  };

  const stopCall = () => {
    if (call) call.stop();
    handleClose();
    handleReset();
  };

  const onCall = () => {
    if (isActive) {
      stopCall();
    } else {
      startCall();
    }
  };

  return {
    call,
    loading: loading || isLoading,
    isActive,
    transcripts,
    current,
    onCall,
  };
};

export default useWeb;
