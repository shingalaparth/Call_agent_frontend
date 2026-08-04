import { ERROR_MESSAGE } from "@/features/voiceAssistant/utils/constants";
import { axiosApi } from "@/shared/utils/axios";
import {
  connectLiveKit,
  disconnectLiveKit,
} from "@/shared/utils/livekitClient";
import toast from "@/shared/utils/toast";
import { useRef, useState } from "react";

const useSandboxWeb = ({ assistantPayload, validateCall }) => {
  const roomRef = useRef(null);
  const micTrackRef = useRef(null);
  const audioElsRef = useRef([]);

  const [loading, setLoading] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const startCall = async () => {
    if (!validateCall()) return;
    if (roomRef.current) return;

    try {
      setLoading(true);

      // Get LiveKit token
      const res = await axiosApi.post("v2/call/web", assistantPayload);
      const { token } = res?.data || {};

      if (!token) {
        throw new Error("LiveKit token missing");
      }

      await connectLiveKit({
        token,
        roomRef,
        micTrackRef,
        audioElsRef,
      });

      setIsActive(true);
    } catch (error) {
      toast.error(error?.message || ERROR_MESSAGE);
      console.error("LiveKit start error:", error);
    } finally {
      setLoading(false);
    }
  };

  const stopCall = async () => {
    await disconnectLiveKit({
      roomRef,
      micTrackRef,
      audioElsRef,
    });

    setIsActive(false);
  };

  const onCall = () => {
    isActive ? stopCall() : startCall();
  };

  return {
    loading,
    isActive,
    onCall,
  };
};

export default useSandboxWeb;
