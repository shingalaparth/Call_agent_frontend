export const CALL_HISTORY_STATUS = {
  initiate: "initiate",
  in_progress: "in-progress",
  ended: "ended",
  skip: "skip",
  completed: "completed",
  timeout: "timeout",
  failed: "failed",
  busy: "busy",
  no_answer: "no-answer",
  validation_failed: "validation-failed",
  rescheduled: "rescheduled",
  aborted: "aborted",
};

export const statusOptions = [
  { value: CALL_HISTORY_STATUS.initiate, label: "Initiate" },
  { value: CALL_HISTORY_STATUS.in_progress, label: "In Progress" },
  { value: CALL_HISTORY_STATUS.ended, label: "Ended" },
  { value: CALL_HISTORY_STATUS.skip, label: "Skip" },
  { value: CALL_HISTORY_STATUS.completed, label: "Completed" },
  { value: CALL_HISTORY_STATUS.timeout, label: "Timeout" },
  { value: CALL_HISTORY_STATUS.failed, label: "Failed" },
  { value: CALL_HISTORY_STATUS.busy, label: "Busy" },
  { value: CALL_HISTORY_STATUS.no_answer, label: "No Answer" },
  { value: CALL_HISTORY_STATUS.validation_failed, label: "Validation Failed" },
  { value: CALL_HISTORY_STATUS.rescheduled, label: "Rescheduled" },
  { value: CALL_HISTORY_STATUS.aborted, label: "Aborted" },
];

export const CALL_LOGS_STAGE = {
  beforeCall: "before-call",
  afterCall: "after-call",
};

export const CALL_LOGS_TYPE = {
  googleCalendar: "googleCalendar",
  email: "email",
  shopify: "shopify",
  failed: "failed",
  api: "api",
  call: "call",
};

export const AUDIO_PLAYBACK_SPEEDS = [1, 1.5, 2];

export const POST_PROCESSING_STATUS = {
  queued: "queued",
  in_progress: "in_progress",
};
