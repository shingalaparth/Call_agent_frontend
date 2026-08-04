import { useEffect } from "react";

export const useCallEvents = (props) => {
  const { call, setLoading, setIsActive, setTranscripts, setCurrent } = props;

  useEffect(() => {
    if (!call) return;

    call.on("call-start", () => {
      setLoading(false);
      setIsActive(true);
    });

    call.on("call-end", () => {
      setIsActive(false);
      setTranscripts([]);
    });

    call.on("message", (message) => {
      if (message.type === "transcript") {
        if (message.transcriptType === "final") {
          setCurrent({});
          setTranscripts((prev) => [...prev, message]);
        } else {
          setCurrent(message);
        }
      }
    });

    call.on("error", () => {
      setLoading(false);
      setTranscripts([]);
    });

    return () => call.removeAllListeners();
  }, [call, setLoading, setIsActive, setTranscripts, setCurrent]);
};
