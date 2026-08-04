import { useState } from "react";
import toast from "@/shared/utils/toast";
import { axiosApi } from "@/shared/utils/axios";
import { isPhoneValid } from "@/shared/utils/phoneValidation";

const usePhone = ({
  assistantId,
  variableValues = {},
  metadata = null,
}) => {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState({});
  const [transcripts, setTranscripts] = useState([]);
  const [isPhoneValidState, setIsPhoneValidState] = useState(true);

  const handlePhone = (phone) => {
    setPhone(phone);
    const isValid = isPhoneValid(phone);
    setIsPhoneValidState(isValid);
  };
  const handlePhoneValidation = (isValid) => setIsPhoneValidState(isValid);
  const WS_BASE_URL = import.meta.env.VITE_REACT_APP_CALL_API_URL;

  const onTranscript = ({ call_uuid }) => {
    const phoneNumber = phone.replace(/\D/g, "");
    const isIndianNumber =
      phoneNumber.startsWith("91") || phone.startsWith("+91");
    const callType = isIndianNumber ? "indian-call" : "international-call";
    const socket = new WebSocket(`${WS_BASE_URL}/${callType}/${call_uuid}`);

    socket.onopen = () => {
      setTranscripts([]);
      console.info("WebSocket connection opened.");
    };
    socket.onclose = () => {
      setTranscripts([]);
      console.info("WebSocket connection closed.");
    };
    socket.onerror = (error) => {
      setTranscripts([]);
      console.error("WebSocket error:", error);
    };
    socket.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (message?.transcriptType === "final") {
          setCurrent({});
          setTranscripts((prev) => [...prev, message]);
        } else {
          setCurrent(message);
        }
      } catch (error) {
        console.error("Failed to parse message:", error);
      }
    };
  };

  const onCall = async () => {
    if (!phone.trim()) {
      toast.error("Please enter a phone number");
      return;
    }

    if (!isPhoneValid(phone)) {
      toast.error("Please enter a valid phone number");
      return;
    }

    try {
      setLoading(true);
      const phoneNumber = phone.replace(/\D/g, "");

      const payload = {
        to_number: phoneNumber,
        assistant_id: assistantId,
        variableValues,
        ...(metadata !== null && { metadata }),
      };

      await axiosApi
        .post("v1/admin/assistant/call", payload)
        .then((response) => {
          const call_uuid = response?.data?.call_uuid;
          if (call_uuid) {
            onTranscript({ call_uuid });
          }
          toast.success("Call initiated successfully!");
          setPhone("");
        })
        .catch((error = {}) => {
          throw new Error(
            error.response?.data?.message || "Call initiation failed"
          );
        });
    } catch (error) {
      toast.error(`Error initiating call: ${error.message}`);
      console.error("Error initiating call:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    current,
    transcripts,
    phone,
    loading,
    onCall,
    handlePhone,
    handlePhoneValidation,
    isPhoneValidState,
  };
};

export default usePhone;
