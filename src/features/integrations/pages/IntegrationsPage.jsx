import IntegrationModal from "@/features/integrations/components/IntegrationModal";
import ShopifyDisconnectModal from "@/features/integrations/components/ShopifyDisconnectModal";
import useWhatsappConnect from "@/features/integrations/hooks/useWhatsappConnect";
import { fetchGoogleApi } from "@/features/integrations/store/googleSlice";
import {
  fetchServersApi,
  serverConfigApi,
  serverDetailApi,
  serverStatusApi,
} from "@/features/integrations/store/integrationSlice";
import { INTEGRATION } from "@/features/integrations/utils/constants";
import { workspaceDetailApi } from "@/features/workspace/store/workspaceSlice";
import CardSkeleton from "@/shared/components/CardSkeleton";
import ProfileAvatar from "@/shared/components/ProfileAvatar";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Check, FileText, Puzzle, Unplug, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FiLoader } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

// ---------------------------------------------------------------------------
// Status Badge
// ---------------------------------------------------------------------------
const getStatusBadge = (status) => {
  if (status === "connect") {
    return (
      <Badge className="bg-green-500/20 text-green-500 border border-green-500/30 text-xs">
        <Check className="w-3 h-3 mr-1" />
        Connected
      </Badge>
    );
  } else if (status === "disconnect") {
    return (
      <Badge className="bg-red-500/20 text-red-500 border border-red-500/30 text-xs">
        Disconnected
      </Badge>
    );
  } else {
    return (
      <Badge className="bg-muted text-muted-foreground border border-border text-xs">
        Not Configured
      </Badge>
    );
  }
};

// ---------------------------------------------------------------------------
// Integration Card
// ---------------------------------------------------------------------------
const IntegrationCard = ({
  server,
  configLoadingId,
  statusLoadingId,
  onConfig,
  onStatus,
  onDoc,
}) => {
  const isConnected = server.status === "connect";

  return (
    <div className="relative p-5 rounded-xl text-card-foreground bg-card border border-border transition-all duration-200 hover:border-primary/30 hover:shadow-md flex flex-col">
      {/* Header: logo + name + status badge */}
      <div className="flex items-start justify-between gap-2 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-white border border-border/50 flex items-center justify-center overflow-hidden flex-shrink-0 shadow-sm">
            {server.logo ? (
              <img
                src={server.logo}
                alt={`${server.name} logo`}
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
            ) : null}
            <div
              className="w-full h-full rounded-xl bg-primary/10 flex items-center justify-center"
              style={{ display: server.logo ? "none" : "flex" }}
            >
              <span className="text-primary font-bold text-base">
                {server.name.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <ShowToolTip tooltipContent={server.name}>
              <p className="font-semibold text-base leading-tight truncate">
                {server.name}
              </p>
            </ShowToolTip>
            <span className="text-xs text-muted-foreground mt-0.5 block truncate">
              {server.category || "Integration"}
            </span>
          </div>
        </div>

        {getStatusBadge(server.status)}
      </div>

      {/* Description */}
      <ShowToolTip tooltipContent={server.description}>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed cursor-default min-h-[2.5rem]">
          {server.description}
        </p>
      </ShowToolTip>

      {/* Connected user profile row */}
      {server.userProfile && (
        <div className="flex items-center gap-0 mb-4 rounded-lg border border-border overflow-hidden">
          <div className="flex items-center gap-2.5 flex-1 min-w-0 px-3 py-2 bg-primary/5">
            <ProfileAvatar userProfile={server.userProfile} size="w-7 h-7" />
            <div className="min-w-0 flex-1">
              {server.userProfile.name && (
                <p className="text-xs font-medium text-card-foreground truncate leading-tight">
                  {server.userProfile.name}
                </p>
              )}
              {server.userProfile.email && (
                <p className="text-xs text-muted-foreground truncate">
                  {server.userProfile.email}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 mt-auto">
        {server?.internal_doc && (
          <Button
            size="sm"
            variant="outline"
            className="flex-shrink-0"
            onClick={(e) => onDoc(e, server.internal_doc)}
          >
            <FileText className="w-3.5 h-3.5 mr-1.5" />
            Docs
          </Button>
        )}

        {isConnected ? (
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onStatus(server);
            }}
            disabled={statusLoadingId === server._id}
            className="flex-1 bg-red-500/10 text-red-500 border-red-500/30 hover:bg-red-500/20"
          >
            {statusLoadingId === server._id ? (
              <FiLoader className="animate-spin w-3.5 h-3.5 mr-1.5" />
            ) : (
              <Unplug className="w-3.5 h-3.5 mr-1.5" />
            )}
            Disconnect
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onConfig(server);
            }}
            disabled={configLoadingId === server._id}
            className="flex-1"
          >
            {configLoadingId === server._id ? (
              <FiLoader className="animate-spin w-3.5 h-3.5 mr-1.5" />
            ) : (
              <Zap className="w-3.5 h-3.5 mr-1.5" />
            )}
            Connect
          </Button>
        )}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
const Integration = () => {
  const dispatch = useDispatch();
  const { serverList } = useSelector((state) => state.integration);
  const servers = useMemo(() => serverList?.data || [], [serverList?.data]);

  const [serverIntegrationModalOpen, setServerIntegrationModalOpen] =
    useState(false);
  const [selectedServer, setSelectedServer] = useState(null);
  const [serverDetails, setServerDetails] = useState(null);
  const [configLoadingId, setConfigLoadingId] = useState(null);
  const [statusLoadingId, setStatusLoadingId] = useState(null);
  const [shopifyDisconnectOpen, setShopifyDisconnectOpen] = useState(false);
  const [shopifyDisconnectServer, setShopifyDisconnectServer] = useState(null);

  const { connectWhatsapp, loading: whatsappLoading } = useWhatsappConnect({
    onSuccess: () => {
      toast.success("WhatsApp Business connected successfully!");
      dispatch(fetchServersApi());
    },
    onError: (msg) => {
      toast.error(msg || "Failed to connect WhatsApp Business");
    },
  });

  useEffect(() => {
    dispatch(fetchServersApi());
  }, [dispatch]);

  const handleConfigClick = async (server) => {
    setConfigLoadingId(server._id);
    try {
      let fetchFn;
      switch (server.slug) {
        case INTEGRATION.whatsappBusiness: {
          void connectWhatsapp(server._id);
          return;
        }
        case INTEGRATION.shopify: {
          const shopifyUrl = import.meta.env.VITE_SHOPIFY_APP_URL;
          if (!shopifyUrl) {
            console.error("VITE_SHOPIFY_APP_URL is not configured");
            setConfigLoadingId(null);
            return;
          }
          localStorage.setItem("shopifyId", server._id);
          window.location.href = shopifyUrl;
          return;
        }
        case INTEGRATION.googleCalendar:
          fetchFn = fetchGoogleApi;
          break;
        default: {
          const response = await dispatch(serverDetailApi(server._id));
          if (response?.data?.data) {
            setServerDetails(response.data.data);
            setSelectedServer(server);
            setServerIntegrationModalOpen(true);
          }
          setConfigLoadingId(null);
          return;
        }
      }
      const response = await dispatch(fetchFn(server._id));
      const authUrl = response?.data?.data;
      if (authUrl) {
        window.location.href = authUrl;
      } else {
        console.error("No auth URL returned");
      }
    } catch (error) {
      console.error("Config click error:", error);
    } finally {
      setConfigLoadingId(null);
    }
  };

  const handleStatusClick = (server) => {
    if (server.slug === INTEGRATION.shopify) {
      setShopifyDisconnectServer(server);
      setShopifyDisconnectOpen(true);
      return;
    }
    handleDisconnect(server);
  };

  const handleDisconnect = async (server, openLink = false) => {
    setStatusLoadingId(server._id);
    try {
      const res = await dispatch(serverStatusApi(server._id));
      if (res.status === 200) {
        if (openLink) {
          const link = res?.data?.data;
          if (link) {
            window.open(link, "_blank", "noopener,noreferrer");
          }
        }
        dispatch(fetchServersApi());
        dispatch(workspaceDetailApi());
      }
    } catch (error) {
      console.error("Status update error:", error);
    } finally {
      setStatusLoadingId(null);
    }
  };

  const onDoc = (event, url) => {
    event.stopPropagation();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const code = searchParams.get("code");
    const shop = searchParams.get("shop");
    const shopifyServerId = localStorage.getItem("shopifyId");
    if (!code || !shop || !shopifyServerId) return;
    const handleShopifyCallback = async () => {
      try {
        await dispatch(
          serverConfigApi(shopifyServerId, {
            credentials: { "shop-domain": shop, code },
          }),
        );
        dispatch(fetchServersApi());
      } catch (e) {
        console.error("Shopify connect failed:", e);
      } finally {
        localStorage.removeItem("shopifyId");
        window.history.replaceState(null, "", window.location.pathname);
      }
    };
    handleShopifyCallback();
  }, [dispatch]);

  const connectedCount = useMemo(
    () => servers.filter((s) => s.status === "connect").length,
    [servers],
  );

  const isLoading = serverList?.loading;
  const isEmpty = !isLoading && servers.length === 0;

  return (
    <div className="h-full overflow-y-auto">
      {/* Page Header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Integrations</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {connectedCount > 0
              ? `${connectedCount} of ${servers.length} integration${
                  servers.length !== 1 ? "s" : ""
                } connected`
              : "Connect your tools and services to extend your voice assistants"}
          </p>
        </div>
      </div>

      {/* Loading skeletons */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} extraRows={1} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {isEmpty && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <div className="bg-primary/10 rounded-2xl p-5">
            <Puzzle className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">
              No integrations available
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
              Check back later for available integrations.
            </p>
          </div>
        </div>
      )}

      {/* Integration grid */}
      {!isLoading && servers.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {servers.map((server) => (
            <IntegrationCard
              key={server._id}
              server={server}
              configLoadingId={
                whatsappLoading && server.slug === INTEGRATION.whatsappBusiness
                  ? server._id
                  : configLoadingId
              }
              statusLoadingId={statusLoadingId}
              onConfig={handleConfigClick}
              onStatus={handleStatusClick}
              onDoc={onDoc}
            />
          ))}
        </div>
      )}

      <IntegrationModal
        serverDetails={serverDetails}
        selectedServer={selectedServer}
        isOpen={serverIntegrationModalOpen}
        onClose={() => setServerIntegrationModalOpen(false)}
      />

      <ShopifyDisconnectModal
        open={shopifyDisconnectOpen}
        onOpenChange={setShopifyDisconnectOpen}
        isLoading={statusLoadingId === shopifyDisconnectServer?._id}
        onConfirm={() => {
          setShopifyDisconnectOpen(false);
          handleDisconnect(shopifyDisconnectServer, true);
        }}
      />
    </div>
  );
};

export default Integration;
