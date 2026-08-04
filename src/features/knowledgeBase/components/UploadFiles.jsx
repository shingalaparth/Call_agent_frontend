import {
  chunkUploadApi,
  getFilesApi,
  initializeFileUpload,
  uploadCompleteApi,
} from "@/features/knowledgeBase/store/knowledgeBaseSlice";
import { Button } from "@/shared/ui/button";
import { Upload } from "lucide-react";
import { useRef } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

const CHUNK_SIZE = 5 * 1024 * 1024; // 5MB

const UploadFile = () => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    e.target.value = "";

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Only PDF, DOC, DOCX, TXT files are allowed.");
      return;
    }

    const MAX_SIZE = 100 * 1024 * 1024; // 100MB
    if (file.size > MAX_SIZE) {
      toast.error("File size cannot exceed 100MB.");
      return;
    }

    uploadFileInChunks(file);
  };

  const uploadFileInChunks = async (file) => {
    const toastId = toast.loading(`${file.name}: Uploading 0%`, {
      style: { minWidth: "250px" },
    });

    const MAX_RETRIES = 3;

    try {
      const totalChunks = Math.ceil(file.size / CHUNK_SIZE);
      const initPayload = {
        fileName: file.name,
        totalChunks,
        fileSize: file.size,
      };

      const initResponse = await dispatch(initializeFileUpload(initPayload));
      const sessionId = initResponse?.data?.sessionId;
      if (!sessionId) throw new Error("Failed to initialize upload");

      for (let index = 0; index < totalChunks; index++) {
        let retryCount = 0;
        let chunkUploaded = false;

        while (retryCount < MAX_RETRIES && !chunkUploaded) {
          try {
            const start = index * CHUNK_SIZE;
            const end = Math.min(start + CHUNK_SIZE, file.size);
            const chunk = file.slice(start, end);

            const formData = new FormData();
            formData.append("chunk", chunk);
            formData.append("chunkIndex", index);

            const response = await dispatch(
              chunkUploadApi(sessionId, formData)
            );

            if (!response || response.error) {
              throw new Error(
                `Chunk ${index + 1} upload failed: ${
                  response?.data?.message || "Unknown"
                }`
              );
            }

            chunkUploaded = true;
            const progress = Math.round(((index + 1) / totalChunks) * 100);
            toast.loading(`${file.name}: Uploading ${progress}%`, {
              id: toastId,
            });
          } catch (error) {
            retryCount++;
            if (retryCount >= MAX_RETRIES) {
              throw error;
            }
            await new Promise((resolve) =>
              setTimeout(resolve, 1000 * retryCount)
            );
          }
        }
      }

      toast.loading(`${file.name}: Finalizing...`, {
        id: toastId,
      });

      const completeResponse = await dispatch(uploadCompleteApi(sessionId));
      if (!completeResponse || completeResponse.error) {
        throw new Error(`Upload finalization failed`);
      }

      dispatch(getFilesApi());
      toast.dismiss(toastId);
    } catch (err) {
      console.error("Chunked upload failed:", err);
      toast.error(`${file.name} upload failed`, { id: toastId });
    }
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        className="hidden"
        onChange={handleFileSelect}
      />

      <Button
        className="flex items-center gap-2 flex-shrink-0"
        onClick={() => fileInputRef.current?.click()}
      >
        <Upload className="h-4 w-4" />
        Upload File
      </Button>
    </div>
  );
};

export default UploadFile;
