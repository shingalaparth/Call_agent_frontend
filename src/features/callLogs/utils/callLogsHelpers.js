import {
  CALL_HISTORY_STATUS,
  POST_PROCESSING_STATUS,
} from "@/features/callLogs/utils/constants";

export const getStatusColor = (status) => {
  switch (status) {
    case CALL_HISTORY_STATUS.initiate:
      return "text-teal-400";
    case CALL_HISTORY_STATUS.in_progress:
      return "text-blue-400";
    case CALL_HISTORY_STATUS.ended:
      return "text-gray-400";
    case CALL_HISTORY_STATUS.completed:
      return "text-green-400";
    case CALL_HISTORY_STATUS.failed:
      return "text-red-400";
    case CALL_HISTORY_STATUS.busy:
      return "text-yellow-400";
    case CALL_HISTORY_STATUS.no_answer:
      return "text-purple-400";
    case CALL_HISTORY_STATUS.timeout:
      return "text-indigo-400";
    case CALL_HISTORY_STATUS.rescheduled:
      return "text-orange-400";
    default:
      return "text-gray-400";
  }
};

export const buildCallHistoryPayload = (params, DEFAULT_PAGE = 1, DEFAULT_PAGE_SIZE = 10) => ({
  page: params.page || DEFAULT_PAGE,
  limit: params.limit || DEFAULT_PAGE_SIZE,
  start_date: params.startDate,
  end_date: params.endDate,
  start_duration: params.start_duration,
  end_duration: params.end_duration,
  status: Array.isArray(params.status)
    ? params.status
    : params.status
    ? [params.status]
    : [],
  success_evaluation: params.success_evaluation,
  call_direction: params.call_direction,
  search: params.search || undefined,
  sort: params.sort || undefined,
});

export const isEvaluatingRow = (row) => {
  const postStatus = row?.original?.postProcessingStatus;
  return (
    postStatus === POST_PROCESSING_STATUS.queued ||
    postStatus === POST_PROCESSING_STATUS.in_progress
  );
};
