import Transcripts from "@/features/voiceAssistant/components/Transcripts";
import WaveformVisualizer from "@/features/voiceAssistant/components/WaveformVisualizer";
import useWeb from "@/features/voiceAssistant/hooks/useWeb";
import { validateAdditionalFields } from "@/features/voiceAssistant/utils/callHelper";
import { useEffect } from "react";
import { IoMicOffOutline, IoMicOutline } from "react-icons/io5";
import { useSelector } from "react-redux";

import toast from "@/shared/utils/toast";

const WebInterface = (props) => {
  const { assistant } = useSelector((state) => state.voiceAssistant);
  const { onCallStateChange, filterValues } = props;

  const vapiAssistantId =
    props?.data?.mm_assistant_id || assistant?.data?.mm_assistant_id;

  const { loading, isActive, transcripts, current, onCall } = useWeb({
    ...props,
    vapiAssistantId,
    variableValues: filterValues,
  });

  const handleClick = () => {
    if (isActive) {
      onCall();
      return;
    }

    if (!validateAdditionalFields(props.additionalFields, filterValues)) {
      toast.error("Please fill the required field");
      return;
    }

    onCall();
  };

  useEffect(() => {
    if (onCallStateChange) {
      onCallStateChange(isActive || loading);
    }
  }, [isActive, loading, onCallStateChange]);

  return (
    <div className="flex flex-col relative w-full h-full">
      {loading && (
        <div className="flex items-center justify-center flex-1 h-full relative z-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 border-t-[3px] border-b-[3px] border-border mx-auto mb-3 sm:mb-4"></div>
            <p className="text-base sm:text-lg lg:text-xl text-foreground">
              Loading...
            </p>
          </div>
        </div>
      )}

      {!loading && (
        <>
          {isActive && (
            <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
              <WaveformVisualizer isActive={isActive} />
            </div>
          )}
          <div className="flex-1 overflow-y-auto px-4 relative z-10 w-full">
            {isActive && (
              <div className="pb-4 pt-10">
                {transcripts.length > 0 && (
                  <>
                    <Transcripts current={current} transcripts={transcripts} />
                  </>
                )}
              </div>
            )}
          </div>

          {/* Button Footer */}
          <div className="flex-shrink-0 p-4 border-t border-border relative z-20 flex justify-center">
            <button
              onClick={handleClick}
              className={`flex items-center justify-center px-4 sm:px-5 py-2 sm:py-3 rounded-lg border-2 transition-all duration-300 shadow-lg cursor-pointer text-sm sm:text-base ${
                isActive
                  ? "bg-red-500 border-red-400 text-white hover:bg-red-600 shadow-red-500/25"
                  : "bg-secondary border-border text-foreground hover:bg-accent shadow-lg"
              }`}
            >
              <div className="flex gap-2 items-center">
                {isActive ? (
                  <>
                    <IoMicOffOutline className="text-xl sm:text-2xl" />
                    <span className="hidden sm:inline">End Call</span>
                    <span className="sm:hidden">End</span>
                  </>
                ) : (
                  <>
                    <IoMicOutline className="text-xl sm:text-2xl" />
                    <span className="hidden sm:inline">Test assistant</span>
                    <span className="sm:hidden">Test</span>
                  </>
                )}
              </div>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default WebInterface;
