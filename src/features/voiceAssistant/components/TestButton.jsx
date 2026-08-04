import VoiceAssistantSidebar from "@/features/voiceAssistant/components/VoiceAssistantSidebar";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { Button } from "@/shared/ui/button";
import { Phone } from "lucide-react";
import { useState } from "react";

const TestButton = ({ assistantData }) => {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <>
      <ShowToolTip tooltipContent="Test Your Assistant">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setOpenSidebar(true)}
          aria-label="Test your assistant"
        >
          <Phone className="w-3.5 h-3.5" />
          <span className="hidden xl:inline ml-1.5">Test</span>
        </Button>
      </ShowToolTip>

      <VoiceAssistantSidebar
        assistantData={assistantData}
        open={openSidebar}
        setOpen={setOpenSidebar}
      />
    </>
  );
};

export default TestButton;
