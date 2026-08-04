import { routes } from "@/app/routes/paths";
import { DEFAULT_STRUCTURED_DATA } from "@/features/voiceAssistant/utils/defaultStructuredData";
import { shortLinkApi } from "@/shared/store/commonSlice";
import toast from "@/shared/utils/toast";

import { Liquid } from "liquidjs";

const _liquid = new Liquid();

export const extractVariableNames = (text) => {
  if (!text) return [];
  const regex = /\{\{(.*?)\}\}/g;
  const names = new Set();
  let match;
  while ((match = regex.exec(text)) !== null) {
    const name = match[1].trim();
    if (name) names.add(name);
  }
  return Array.from(names);
};

export const validateLiquidTemplate = (text) => {
  if (!text) return { valid: true, error: null };
  try {
    _liquid.parse(text);
    return { valid: true, error: null };
  } catch (e) {
    return { valid: false, error: e.message };
  }
};

export const normalizeVariableSyntax = (text) => {
  if (!text) return text;
  return text.replace(/\{\{\s*([^}]+?)\s*\}\}/g, "{{ $1 }}");
};

export const getToolIds = (tools) =>
  (tools || [])
    .flatMap((entry) =>
      typeof entry === "string" ? [entry] : entry?.tools || [],
    )
    .filter((id) => typeof id === "string");

export const validateAssistantName = (name) => {
  const validPattern = /^[a-zA-Z0-9\s-]+$/;
  return validPattern.test(name) && name.trim().length > 0;
};

export const parseKeyTerms = (keyTermsString) => {
  if (!keyTermsString || typeof keyTermsString !== "string") return [];
  return keyTermsString
    .split(",")
    .map((term) => term.trim())
    .filter((term) => term !== "");
};

// Helper: Normalize a key string by removing non-alphanumeric characters and converting to lowercase
const normalizeKey = (key) => {
  return key ? key.replace(/[^a-zA-Z0-9]/g, "").toLowerCase() : "";
};

/**
 * Removes user-provided structured data fields that duplicate default fields.
 * Comparison is done using normalized keys (alphanumeric only, lowercase).
 * @param {Array} userStructuredData - User-provided structured data fields
 * @returns {Array} Filtered array with duplicate fields removed
 */
export const sanitizeStructuredData = (userStructuredData) => {
  if (!userStructuredData || typeof userStructuredData !== "object") return {};

  const defaultKeysNormalized = new Set(
    Object.keys(DEFAULT_STRUCTURED_DATA).map(normalizeKey).filter(Boolean),
  );

  return Object.fromEntries(
    Object.entries(userStructuredData).filter(([k]) => {
      if (!k) return false;
      return !defaultKeysNormalized.has(normalizeKey(k));
    }),
  );
};

export const copyAssistantPublicUrl = async (assistantId, dispatch) => {
  const origin = window.location.origin;
  const organization = localStorage.getItem("organization");
  const workspace = localStorage.getItem("workspace");

  if (!organization || !workspace || !assistantId) return false;

  const route = routes.public.voiceAssistant(
    organization,
    workspace,
    assistantId,
  );
  const url = origin + route;

  try {
    const res = await dispatch(shortLinkApi(url));
    if (res?.data) {
      await navigator.clipboard.writeText(res.data);
      toast.success("URL copied to clipboard!");
    }
    return true;
  } catch {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("URL copied to clipboard!");
      return true;
    } catch {
      toast.error("Failed to copy URL");
      return false;
    }
  }
};

export const callInsightPlanToArray = (obj) =>
  Object.entries(obj || {}).map(([key, val]) => ({ key, ...val }));

export const callInsightPlanToObject = (arr) =>
  Object.fromEntries((arr || []).map(({ key, ...val }) => [key, val]));

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};
