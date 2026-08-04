import { useState } from "react";
import axios from "axios";
import toast from "@/shared/utils/toast";
import { isPhoneValid } from "@/shared/utils/phoneValidation";
import {
  SHOWCASE_PAYLOAD,
  SHOWCASE_METADATA,
} from "@/features/showcase/utils/constants";

// Separate axios instance — same base URL, no auth interceptors (public page)
const showcaseAxios = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

const useShowcaseCall = () => {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [isPhoneValidState, setIsPhoneValidState] = useState(true);

  const handlePhone = (val) => {
    setPhone(val);
    setIsPhoneValidState(val ? isPhoneValid(val) : true);
  };

  const handlePhoneValidation = (isValid) => setIsPhoneValidState(isValid);

  const onCall = async ({ flow }) => {
    if (!phone.trim()) {
      toast.error("Please enter a phone number");
      return;
    }
    if (!isPhoneValid(phone)) {
      toast.error("Please enter a valid phone number");
      return;
    }
    if (!flow?.assistant_id || !flow?.organization || !flow?.workspace) {
      toast.error("Invalid flow configuration");
      return;
    }

    try {
      setLoading(true);

      const nameParts = name.trim().split(" ");
      const firstName = nameParts[0] || name;
      const lastName = nameParts.slice(1).join(" ") || "";

      const staticPayload = SHOWCASE_PAYLOAD[flow.flowType]?.({
        firstName,
        lastName,
        phone,
      });

      const staticMetadata = SHOWCASE_METADATA[flow.flowType] || {};

      const body = {
        to_number: phone,
        assistant_id: flow.assistant_id,
        ...(staticPayload && { variableValues: staticPayload }),
        ...(Object.keys(staticMetadata).length && { metadata: staticMetadata }),
      };

      await showcaseAxios
        .post("v1/admin/assistant/call", body, {
          headers: {
            ...(flow.organization && { organization: flow.organization }),
            ...(flow.workspace && { workspace: flow.workspace }),
          },
        })
        .then((res) => {
          toast.success(res?.data?.message || "Call initiated successfully.");
          setPhone("");
          setName("");
        })
        .catch((error) => {
          throw new Error(
            error?.response?.data?.message || "Call initiation failed",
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
    phone,
    name,
    loading,
    isPhoneValidState,
    handlePhone,
    handlePhoneValidation,
    setName,
    onCall,
  };
};

export default useShowcaseCall;
