import { FileText, Image as ImageIcon, Mic } from "lucide-react";

export const ITEMS_PER_PAGE = 10;

/* ── File upload ── */
export const MAX_FILE_SIZE = 5 * 1024 * 1024;
export const MAX_IMAGES = 4;
export const IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/gif",
  "image/webp",
];
export const VIDEO_TYPES = [
  "video/mp4",
  "video/webm",
  "video/avi",
  "video/quicktime",
  "video/ogg",
];
export const PDF_TYPES = ["application/pdf"];
export const AUDIO_TYPES = [
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/ogg",
  "audio/aac",
  "audio/webm",
  "audio/x-m4a",
];

export const ATTACH_ITEMS = [
  {
    key: "document",
    label: "Document",
    icon: FileText,
    color: "#6366f1",
    bg: "rgba(99,102,241,0.15)",
    accept: ".pdf,.doc,.docx,.txt,.xls,.xlsx,.ppt,.pptx",
  },
  {
    key: "media",
    label: "Photos & Videos",
    icon: ImageIcon,
    color: "#a855f7",
    bg: "rgba(168,85,247,0.15)",
    accept: "image/*,video/*",
  },
  {
    key: "audio",
    label: "Audio",
    icon: Mic,
    color: "#f97316",
    bg: "rgba(249,115,22,0.15)",
    accept: "audio/*",
  },
];

export const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const isImageFile = (f) =>
  IMAGE_TYPES.includes(f.type) || f.type.startsWith("image/");
export const isVideoFile = (f) =>
  VIDEO_TYPES.includes(f.type) || f.type.startsWith("video/");
export const isPdfFile = (f) => PDF_TYPES.includes(f.type);
export const isAudioFile = (f) =>
  AUDIO_TYPES.includes(f.type) || f.type.startsWith("audio/");

export const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
  });

export const STAGE_COLORS = [
  {
    bg: "rgba(20,184,166,0.12)",
    border: "rgba(20,184,166,0.30)",
    text: "#2dd4bf",
    solid: "#14b8a6",
  },
  {
    bg: "rgba(245,158,11,0.12)",
    border: "rgba(245,158,11,0.30)",
    text: "#fbbf24",
    solid: "#f59e0b",
  },
  {
    bg: "rgba(99,102,241,0.12)",
    border: "rgba(99,102,241,0.30)",
    text: "#818cf8",
    solid: "#6366f1",
  },
  {
    bg: "rgba(236,72,153,0.12)",
    border: "rgba(236,72,153,0.30)",
    text: "#f472b6",
    solid: "#ec4899",
  },
  {
    bg: "rgba(16,185,129,0.12)",
    border: "rgba(16,185,129,0.30)",
    text: "#34d399",
    solid: "#10b981",
  },
  {
    bg: "rgba(14,165,233,0.12)",
    border: "rgba(14,165,233,0.30)",
    text: "#38bdf8",
    solid: "#0ea5e9",
  },
  {
    bg: "rgba(139,92,246,0.12)",
    border: "rgba(139,92,246,0.30)",
    text: "#a78bfa",
    solid: "#8b5cf6",
  },
  {
    bg: "rgba(244,63,94,0.12)",
    border: "rgba(244,63,94,0.30)",
    text: "#fb7185",
    solid: "#f43f5e",
  },
];

export const getStageColor = (index) =>
  STAGE_COLORS[index % STAGE_COLORS.length];

/* ── Template ── */
export const TEMPLATE_STATUS_CLASSES = {
  APPROVED: "bg-green-500/15 text-green-500",
  PENDING: "bg-yellow-500/15 text-yellow-500",
  REJECTED: "bg-destructive/15 text-destructive",
  PAUSED: "bg-muted text-muted-foreground",
};

export const TEMPLATE_CATEGORY_CLASSES = {
  UTILITY: "text-indigo-500",
  MARKETING: "text-purple-500",
  AUTHENTICATION: "text-amber-500",
};

export const isDynamicUrl = (url) => url?.includes("{{");

export const stripTemplateVar = (v) => v.replace(/^\{\{|\}\}$/g, "");

export const getTemplatePreviewText = (text, bodyVars, headerVars = {}) => {
  const allVars = { ...headerVars, ...bodyVars };
  return Object.entries(allVars).reduce(
    (acc, [key, val]) => acc.replace(`{{${key}}}`, val || `{{${key}}}`),
    text,
  );
};

export const formatSessionDate = (dateStr) => {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  if (diff < 60000) return "Just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h`;
  return new Date(dateStr).toLocaleDateString([], {
    month: "short",
    day: "numeric",
  });
};

export const getChatDateLabel = (dateStr) => {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today.getTime() - 86400000);
  const msgDay = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  if (msgDay.getTime() === today.getTime()) return "Today";
  if (msgDay.getTime() === yesterday.getTime()) return "Yesterday";
  return d.toLocaleDateString([], {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};
