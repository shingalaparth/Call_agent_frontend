export const buildCallLogDetail = (callLog) => {
  if (!callLog) return {};

  return {
    transcript: callLog?.call_transcript,
    finalTranscriptUrl: callLog?.final_transcript ?? null,
    summary: callLog?.call_summary,
    recordingUrl: callLog?.recording_url,
    success_evaluation: callLog?.success_evaluation,
    variableValues: callLog?.variableValues,
    structuredData: callLog?.structuredData,
    error: callLog?.call_history?.error || callLog?.error,
    callLogs: callLog?.call_logs,
    processedData: callLog?.processedData,
    outcome: callLog?.outcome,
    shortLink: callLog?.shortLink,
  };
};
