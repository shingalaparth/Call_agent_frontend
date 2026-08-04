import { routes } from "@/app/routes/paths";
import WhatsAppAssistantCard from "@/features/whatsappAssistant/components/WhatsAppAssistantCard";
import { fetchWhatsappAssistantListAPI } from "@/features/whatsappAssistant/store/whatsappAssistantSlice";
import CardSkeleton from "@/shared/components/CardSkeleton";
import { Button } from "@/shared/ui/button";
import { MessageCircle, Plus } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

const WhatsAppAssistantListPage = () => {
  const dispatch = useDispatch();

  const { whatsappAssistantList } = useSelector(
    (state) => state.whatsappAssistant,
  );
  const isLoading = whatsappAssistantList?.loading;
  const isEmpty =
    !isLoading && (whatsappAssistantList?.data?.length ?? 0) === 0;

  useEffect(() => {
    dispatch(fetchWhatsappAssistantListAPI({ select: { phoneNumber: 1 } }));
  }, [dispatch]);

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            WhatsApp Assistants
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your AI WhatsApp assistants
          </p>
        </div>

        <Button asChild className="flex-shrink-0 flex items-center gap-2">
          <Link to={routes.wk.whatsappAssistant.create}>
            <Plus className="h-4 w-4" />
            New Assistant
          </Link>
        </Button>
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
            <MessageCircle className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">
              No WhatsApp assistants yet
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
              Connect your first WhatsApp assistant to start handling messages
              automatically.
            </p>
          </div>
          <Button asChild className="flex items-center gap-2 mt-2">
            <Link to={routes.wk.whatsappAssistant.create}>
              <Plus className="h-4 w-4" />
              New Assistant
            </Link>
          </Button>
        </div>
      )}

      {/* Assistants grid */}
      {!isLoading && (whatsappAssistantList?.data?.length ?? 0) > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {whatsappAssistantList.data.map((assistant) => (
            <WhatsAppAssistantCard
              key={assistant._id || assistant.id}
              assistant={assistant}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default WhatsAppAssistantListPage;
