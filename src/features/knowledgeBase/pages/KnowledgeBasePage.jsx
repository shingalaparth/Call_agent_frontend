import { routes } from "@/app/routes/paths";
import DeleteFileModal from "@/features/knowledgeBase/components/DeleteFileModal";
import UploadFile from "@/features/knowledgeBase/components/UploadFiles";
import {
  getFilesApi,
  pollingProgressApi,
} from "@/features/knowledgeBase/store/knowledgeBaseSlice";
import Table from "@/shared/components/Table";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { formatFileSize } from "@/shared/utils/file";
import { format } from "date-fns";
import { BookOpen, Loader2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const POLLING_INTERVAL = 5000; // 5 seconds

const KnowledgeBase = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { getFiles } = useSelector((state) => state.knowledgeBase);
  const { workspaceDetail } = useSelector((state) => state.workspace);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [fileToDelete, setFileToDelete] = useState(null);

  const loading = getFiles?.loading ?? false;
  const data = useMemo(() => getFiles?.data || [], [getFiles?.data]);

  const pollingIntervalRef = useRef(null);

  // Initial fetch
  useEffect(() => {
    if (workspaceDetail?.data && !workspaceDetail.data.knowledgeBaseEnabled) {
      navigate(routes.wk.integration);
      return;
    }
    dispatch(getFilesApi());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, workspaceDetail?.data?.knowledgeBaseEnabled]);

  // Polling effect
  useEffect(() => {
    const processingFiles = data?.filter((f) => f.status === "processing");

    if (processingFiles && processingFiles?.length > 0) {
      // If interval not already running, start it
      if (!pollingIntervalRef.current) {
        pollingIntervalRef.current = setInterval(() => {
          processingFiles.forEach((file) => {
            if (file._id) {
              dispatch(pollingProgressApi(file._id));
            }
          });
        }, POLLING_INTERVAL);
      }
    } else {
      // No processing files → clear interval if running
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
        pollingIntervalRef.current = null;
      }
    }

    // Cleanup on unmount
    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
        pollingIntervalRef.current = null;
      }
    };
  }, [dispatch, data]);

  const columns = [
    {
      label: "Name",
      renderCell: (item) => {
        const isProcessing = item?.status === "processing";
        const isFailed = item?.status === "failed";

        return (
          <div className="flex flex-col items-start gap-1 w-full">
            <div className="flex items-center gap-2 overflow-hidden w-full">
              {isProcessing && (
                <Loader2 className="w-4 h-4 animate-spin text-blue-500 flex-shrink-0" />
              )}
              <span className="truncate w-full">{item?.fileName || "-"}</span>
            </div>
            <div className="flex gap-2">
              {isProcessing && (
                <div className="flex gap-2 items-center">
                  <Badge
                    variant="outline"
                    className="border-blue-500 text-blue-500 text-xs"
                  >
                    Processing
                  </Badge>
                  <span className="text-sm text-blue-500">
                    {item?.processingPercentage ?? 0}%
                  </span>
                </div>
              )}
              {isFailed && (
                <Badge variant="destructive" className="text-xs">
                  Failed
                </Badge>
              )}
            </div>
          </div>
        );
      },
    },
    {
      label: "Type",
      renderCell: (item) => item?.type || "-",
    },
    {
      label: "Size",
      renderCell: (item) => formatFileSize(item?.size),
    },
    {
      label: "Upload Date",
      renderCell: (item) =>
        item?.createdAt ? format(new Date(item.createdAt), "PPpp") : "-",
    },
    {
      label: "Actions",
      renderCell: (item) => (
        <Button
          size="icon"
          variant="ghost"
          className="text-destructive hover:text-red-600 cursor-pointer rounded-full"
          onClick={(e) => {
            e.stopPropagation();
            setFileToDelete(item);
            setDeleteModalOpen(true);
          }}
          title="Delete File"
          aria-label={`Delete ${item?.fileName || "file"}`}
          disabled={item?.status === "processing" || !item.collectionName}
        >
          <FiTrash2 className="w-4 h-4" />
        </Button>
      ),
    },
  ];

  const isEmpty = !loading && data.length === 0;

  return (
    <div className="h-full overflow-y-auto">
      {/* Page Header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Knowledge Base</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {data.length > 0
              ? `${data.length} file${data.length !== 1 ? "s" : ""} uploaded`
              : "Upload documents to train your voice assistants"}
          </p>
        </div>
        <UploadFile />
      </div>

      {/* Empty state */}
      {isEmpty && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <div className="bg-primary/10 rounded-2xl p-5">
            <BookOpen className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">
              No files uploaded yet
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
              Upload PDFs, Word documents, or text files to give your assistants
              domain knowledge.
            </p>
          </div>
          <UploadFile />
        </div>
      )}

      {/* File table */}
      {!isEmpty && (
        <div className="rounded-xl border border-border overflow-hidden bg-card">
          <Table
            data={data}
            columns={columns}
            loading={loading}
            emptyMessage="No files uploaded yet"
          />
        </div>
      )}

      {deleteModalOpen && (
        <DeleteFileModal
          open={deleteModalOpen}
          setOpen={setDeleteModalOpen}
          file={fileToDelete}
        />
      )}
    </div>
  );
};

export default KnowledgeBase;
