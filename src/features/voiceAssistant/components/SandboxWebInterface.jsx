import useSandboxWeb from "@/features/voiceAssistant/hooks/useSandboxWeb";
import { useEffect } from "react";
import { IoMicOffOutline, IoMicOutline } from "react-icons/io5";

const SandboxWebInterface = ({
  onCallStateChange,
  assistantPayload,
  data,
  validateCall,
}) => {
  const { loading, isActive, onCall } = useSandboxWeb({
    data,
    assistantPayload,
    validateCall,
  });

  useEffect(() => {
    onCallStateChange?.(isActive || loading);
  }, [isActive, loading, onCallStateChange]);

  return (
    <div className="flex flex-col relative w-full h-full">
      {/* Button Footer */}
      <div className="p-4 border-t border-border flex justify-center">
        <button
          onClick={onCall}
          disabled={loading}
          className={`cursor-pointer flex items-center gap-2 px-5 py-3 rounded-lg border-2 transition-all ${
            isActive
              ? "bg-red-500 border-red-400 text-white"
              : "bg-secondary border-border text-foreground"
          } ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-current" />
              Connecting…
            </>
          ) : isActive ? (
            <>
              <IoMicOffOutline className="text-xl" />
              End Call
            </>
          ) : (
            <>
              <IoMicOutline className="text-xl" />
              Test Assistant
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default SandboxWebInterface;
