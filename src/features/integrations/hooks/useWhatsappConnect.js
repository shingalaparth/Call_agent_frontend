import { serverConfigApi } from "@/features/integrations/store/integrationSlice";
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";

const useWhatsappConnect = ({ onSuccess, onError } = {}) => {
  const dispatch = useDispatch();
  const whatsappRef = useRef(null);
  const listenerAdded = useRef(false);
  const [loading, setLoading] = useState(false);

  const loadFacebookSDK = (appId) =>
    new Promise((resolve, reject) => {
      if (window.FB) {
        resolve(window.FB);
        return;
      }

      if (!listenerAdded.current) {
        listenerAdded.current = true;
        window.addEventListener("message", (event) => {
          if (!event.origin.endsWith("facebook.com")) return;
          try {
            const parsed = JSON.parse(event.data);
            if (
              parsed.type === "WA_EMBEDDED_SIGNUP" &&
              parsed.event === "FINISH"
            ) {
              whatsappRef.current = {
                waba_id: parsed.data?.waba_id,
                business_id: parsed.data?.business_id,
                phone_number_id: parsed.data?.phone_number_id,
              };
            }
          } catch (e) {
            console.error("Facebook message parse error:", e);
          }
        });
      }

      window.fbAsyncInit = () => {
        window.FB.init({ appId, cookie: true, xfbml: true, version: "v25.0" });
        window.FB.AppEvents.logPageView();
        resolve(window.FB);
      };

      if (!document.getElementById("facebook-jssdk")) {
        const firstScript = document.getElementsByTagName("script")[0];
        const script = document.createElement("script");
        script.id = "facebook-jssdk";
        script.src = "https://connect.facebook.net/en_US/sdk.js";
        script.async = true;
        script.defer = true;
        script.onerror = () => reject(new Error("Failed to load Facebook SDK"));
        firstScript.parentNode.insertBefore(script, firstScript);
      }
    });

  const handleCode = async (code, serverId) => {
    try {
      const extra = whatsappRef.current ?? {};
      const credentials = {
        code,
        "waba-id": extra.waba_id,
        business_id: extra.business_id,
        phone_number_id: extra.phone_number_id,
      };
      const res = await dispatch(serverConfigApi(serverId, { credentials }));
      setLoading(false);
      if (res?.data?.status_code === 200) {
        onSuccess?.(res.data);
      } else {
        onError?.(res?.data?.message || "Failed to connect WhatsApp");
      }
    } catch (err) {
      setLoading(false);
      onError?.(err.message || "Failed to connect WhatsApp");
    }
  };

  const connectWhatsapp = async (serverId) => {
    const appId = import.meta.env.VITE_META_APP_ID;
    const configId = import.meta.env.VITE_META_CONFIG_ID;

    if (!appId || !configId) {
      console.error(
        "VITE_META_APP_ID or VITE_META_CONFIG_ID is not configured",
      );
      return;
    }

    try {
      setLoading(true);
      const FB = await loadFacebookSDK(appId);

      FB.login(
        (response) => {
          if (!response.authResponse) {
            return;
          }

          const code = response.authResponse.code;
          if (code) {
            handleCode(code, serverId);
          } else {
            FB.getLoginStatus((statusResponse) => {
              const fallbackCode = statusResponse.authResponse?.code;
              if (fallbackCode) {
                handleCode(fallbackCode, serverId);
              } else {
                setLoading(false);
                console.error(
                  "No auth code received from Facebook",
                  statusResponse,
                );
              }
            });
          }
        },
        {
          display: "popup",
          config_id: configId,
          response_type: "code",
          override_default_response_type: true,
        },
      );
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error("Facebook SDK load error:", error);
    }
  };

  return { connectWhatsapp, loading };
};

export default useWhatsappConnect;
