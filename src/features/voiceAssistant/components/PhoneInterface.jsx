import Transcripts from "@/features/voiceAssistant/components/Transcripts";
import usePhone from "@/features/voiceAssistant/hooks/usePhone";
import { validateAdditionalFields } from "@/features/voiceAssistant/utils/callHelper";
import { PhoneInput } from "@/shared/ui/phone-input";
import { useEffect, useState } from "react";
import { BiPhone, BiPhoneCall } from "react-icons/bi";

import toast from "@/shared/utils/toast";

const PhoneInterface = ({
  assistantId,
  isCustomType,
  additionalFields,
  filterValues,
  variablesData,
  metadataData,
  onCallStateChange,
}) => {
  const {
    current,
    transcripts,
    loading,
    phone,
    onCall,
    handlePhone,
    handlePhoneValidation,
    isPhoneValidState,
  } = usePhone({
    assistantId,
    variableValues: isCustomType ? filterValues : variablesData,
    metadata: !isCustomType ? metadataData : null,
  });

  const [callStarted, setCallStarted] = useState(false);

  useEffect(() => {
    if ((transcripts && transcripts.length > 0) || loading) {
      setCallStarted(true);
    }
  }, [transcripts, loading]);

  // Sync with parent
  useEffect(() => {
    if (onCallStateChange) {
      onCallStateChange(callStarted);
    }
  }, [callStarted, onCallStateChange]);

  const callDisabled = !phone.trim() || !isPhoneValidState || loading;

  const handleStartCall = async () => {
    if (isCustomType && !validateAdditionalFields(additionalFields, filterValues)) {
      toast.error("Please fill the required field");
      return;
    }
    setCallStarted(true); // Optimistically set started for UI transition
    await onCall();
  };

  return (
    <div className="flex flex-col relative w-full h-full">
      <div className="flex-1 overflow-y-auto px-4 w-full relative z-10">
        {callStarted && (
          <div className="pb-4 pt-4">
            {transcripts.length > 0 ? (
              <>
                <Transcripts current={current} transcripts={transcripts} />
              </>
            ) : (
              <div className="relative flex justify-center">
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-60 xl:h-60 rounded-full border-4 border-border bg-muted backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 sm:p-6">
                  <div className="lg:mb-6 mb-2">
                    <BiPhoneCall className="w-8 h-8 lg:w-12 lg:h-12 text-foreground" />
                  </div>
                  <h2 className="text-foreground text-md lg:text-2xl font-medium mb-2 leading-relaxed">
                    We will call you
                    <br />
                    momentarily
                  </h2>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {!callStarted && (
        <div className="flex-shrink-0 p-4 border-t border-border relative z-20 w-full mt-auto">
          <label className="block text-start text-base font-medium text-muted-foreground mb-2">
            Phone Number
          </label>
          <div className="flex flex-col md:flex-row md:items-start md:gap-4 gap-3">
            <div className="flex-1">
              <PhoneInput
                value={phone}
                onChange={handlePhone}
                onValidationChange={handlePhoneValidation}
                showValidation={true}
                validationMessage="Please enter a valid phone number"
                placeholder="Enter phone number"
                prefix=""
                defaultCountry="in"
                disabled={loading}
              />
            </div>

            <button
              onClick={handleStartCall}
              disabled={callDisabled}
              className={`w-full md:w-auto md:flex-shrink-0 whitespace-nowrap px-6 py-3 flex items-center justify-center gap-2 text-foreground border border-border text-base font-medium !rounded-lg transition ${
                callDisabled
                  ? "bg-muted cursor-not-allowed"
                  : "bg-secondary hover:bg-accent"
              }`}
              type="button"
              aria-disabled={callDisabled}
            >
              {loading ? (
                <span>Calling...</span>
              ) : (
                <>
                  <BiPhone className="h-5 w-5" />
                  Start Call
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhoneInterface;
