import { routes } from "@/app/routes/paths";
import ApiToolCard from "@/features/apiTools/components/ApiToolCard";
import ApiToolFormDrawer from "@/features/apiTools/components/ApiToolFormDrawer";
import DeleteToolModal from "@/features/apiTools/components/DeleteToolModal";
import {
  deleteApiToolApi,
  fetchApiToolsApi,
  updateApiToolApi,
} from "@/features/apiTools/store/apiToolsSlice";
import CardSkeleton from "@/shared/components/CardSkeleton";
import { Button } from "@/shared/ui/button";
import { Plus, Wrench } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const ApiToolsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toolList, deleteTool } = useSelector((s) => s.apiTools);
  const { workspaceDetail } = useSelector((s) => s.workspace);

  const tools = useMemo(() => toolList?.data || [], [toolList?.data]);
  const isLoading = toolList?.loading;
  const isEmpty = !isLoading && tools.length === 0;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingTool, setEditingTool] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ open: false, tool: null });
  const [togglingId, setTogglingId] = useState(null);

  useEffect(() => {
    if (workspaceDetail?.data && !workspaceDetail.data.apiToolEnabled) {
      navigate(routes.wk.integration);
      return;
    }
    dispatch(fetchApiToolsApi());
  }, [dispatch, workspaceDetail?.data?.apiToolEnabled]);

  const handleEdit = (tool) => {
    setEditingTool(tool);
    setDrawerOpen(true);
  };

  const handleCreate = () => {
    setEditingTool(null);
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setEditingTool(null);
  };

  const handleDrawerSuccess = () => {
    handleDrawerClose();
    dispatch(fetchApiToolsApi());
  };

  const handleToggle = async (tool) => {
    setTogglingId(tool._id);
    const res = await dispatch(
      updateApiToolApi(tool._id, { isActive: !tool.isActive }),
    );
    if (res?.status === 200) {
      toast.success(tool.isActive ? "Tool disconnected" : "Tool connected");
      dispatch(fetchApiToolsApi());
    }
    setTogglingId(null);
  };

  const handleDeleteConfirm = async () => {
    const res = await dispatch(deleteApiToolApi(deleteModal.tool._id));
    if (res?.status === 200) {
      toast.success("Tool deleted");
      setDeleteModal({ open: false, tool: null });
      dispatch(fetchApiToolsApi());
    }
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">API Tools</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {tools.length > 0
              ? `${tools.filter((t) => t.isActive).length} of ${
                  tools.length
                } tool${tools.length !== 1 ? "s" : ""} connected`
              : "Define custom API endpoints your voice assistants can call during a conversation"}
          </p>
        </div>
        <Button
          className="flex-shrink-0 flex items-center gap-2"
          onClick={handleCreate}
        >
          <Plus className="h-4 w-4" />
          New Tool
        </Button>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} extraRows={1} />
          ))}
        </div>
      )}

      {isEmpty && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <div className="bg-primary/10 rounded-2xl p-5">
            <Wrench className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">
              No API tools yet
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
              Create your first tool to let voice assistants call your APIs
              during live calls.
            </p>
          </div>
          <Button
            className="flex items-center gap-2 mt-2"
            onClick={handleCreate}
          >
            <Plus className="h-4 w-4" />
            New Tool
          </Button>
        </div>
      )}

      {!isLoading && tools.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool) => (
            <ApiToolCard
              key={tool._id}
              tool={tool}
              togglingId={togglingId}
              onEdit={handleEdit}
              onToggle={handleToggle}
              onDelete={(t) => setDeleteModal({ open: true, tool: t })}
            />
          ))}
        </div>
      )}

      <ApiToolFormDrawer
        open={drawerOpen}
        tool={editingTool}
        onClose={handleDrawerClose}
        onSuccess={handleDrawerSuccess}
      />

      <DeleteToolModal
        open={deleteModal.open}
        tool={deleteModal.tool}
        loading={deleteTool?.loading}
        onClose={() => setDeleteModal({ open: false, tool: null })}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
};

export default ApiToolsPage;
