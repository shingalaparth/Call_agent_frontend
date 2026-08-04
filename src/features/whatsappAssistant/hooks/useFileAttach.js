import {
  MAX_FILE_SIZE,
  MAX_IMAGES,
  fileToBase64,
  formatFileSize,
  isAudioFile,
  isImageFile,
  isVideoFile,
} from "@/features/whatsappAssistant/utils/constants";
import { useCallback, useEffect, useRef, useState } from "react";

export function useFileAttach() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [sizeError, setSizeError] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const documentInputRef = useRef(null);
  const mediaInputRef = useRef(null);
  const audioInputRef = useRef(null);

  const inputRefs = {
    document: documentInputRef,
    media: mediaInputRef,
    audio: audioInputRef,
  };

  /* Preview URLs */
  useEffect(() => {
    if (!selectedFiles.length) {
      setPreviewUrls([]);
      return;
    }
    const urls = selectedFiles.map((f) =>
      isImageFile(f) || isVideoFile(f) ? URL.createObjectURL(f) : "",
    );
    setPreviewUrls(urls);
    return () => {
      urls.forEach((u) => u && URL.revokeObjectURL(u));
    };
  }, [selectedFiles]);

  /* Auto-dismiss size error */
  useEffect(() => {
    if (!sizeError) return;
    const t = setTimeout(() => setSizeError(null), 4000);
    return () => clearTimeout(t);
  }, [sizeError]);

  const addFile = useCallback(
    (file) => {
      if (file.size > MAX_FILE_SIZE) {
        setSizeError(
          `"${file.name}" is ${formatFileSize(file.size)}. Max 5 MB.`,
        );
        return;
      }
      if (isImageFile(file) && selectedFiles.length >= MAX_IMAGES) {
        setSizeError(`Max ${MAX_IMAGES} images.`);
        return;
      }
      setSizeError(null);
      setSelectedFiles((prev) => [...prev, file]);
    },
    [selectedFiles.length],
  );

  const handleFileChange = useCallback(
    (e) => {
      Array.from(e.target.files || []).forEach(addFile);
      e.target.value = "";
    },
    [addFile],
  );

  const handlePaste = useCallback(
    (e) => {
      for (const item of e.clipboardData.items) {
        if (item.type.startsWith("image")) {
          const f = item.getAsFile();
          if (f) addFile(f);
        }
      }
    },
    [addFile],
  );

  const removeFile = useCallback((index) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearFiles = useCallback(() => {
    setSelectedFiles([]);
  }, []);

  /* Build media payload for send */
  const buildMediaPayload = useCallback(
    async (onProgress) => {
      if (!selectedFiles.length) return { mediaBytes: [], mediaNames: [] };
      const interval = setInterval(() => {
        onProgress?.((p) => {
          if (p >= 90) {
            clearInterval(interval);
            return 90;
          }
          return p + Math.random() * 15;
        });
      }, 200);
      const mediaBytes = await Promise.all(selectedFiles.map(fileToBase64));
      const mediaNames = selectedFiles.map((f) => f.name);
      clearInterval(interval);
      return { mediaBytes, mediaNames };
    },
    [selectedFiles],
  );

  const getMediaType = useCallback(() => {
    if (!selectedFiles.length) return undefined;
    const f = selectedFiles[0];
    if (isImageFile(f)) return "image";
    if (isVideoFile(f)) return "video";
    if (isAudioFile(f)) return "audio";
    return "document";
  }, [selectedFiles]);

  const startUpload = useCallback(() => {
    setUploading(true);
    setUploadProgress(5);
  }, []);
  const finishUpload = useCallback(() => {
    setUploadProgress(100);
    setTimeout(() => {
      setUploading(false);
      setUploadProgress(0);
    }, 300);
  }, []);

  return {
    /* state */
    selectedFiles,
    previewUrls,
    sizeError,
    setSizeError,
    uploading,
    uploadProgress,
    setUploadProgress,
    /* refs */
    documentInputRef,
    mediaInputRef,
    audioInputRef,
    inputRefs,
    /* file helpers */
    addFile,
    handleFileChange,
    handlePaste,
    removeFile,
    clearFiles,
    /* upload helpers */
    buildMediaPayload,
    startUpload,
    finishUpload,
    getMediaType,
  };
}
