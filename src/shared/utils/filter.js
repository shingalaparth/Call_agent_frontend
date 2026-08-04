import moment from "moment-timezone";

const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone;

const formatISOWithTz = (date, hours, minutes, seconds = 0) => {
  return moment(date)
    .tz(userTz)
    .hours(hours)
    .minutes(minutes)
    .seconds(seconds)
    .milliseconds(0)
    .format();
};

export const getActiveFilters = (filters, options = {}) => {
  const { includeStatus = true, includeAssistant = true } = options;

  const activeFilters = {};

  // Single date filter takes priority over date range
  if (filters?.singleDate) {
    const [startH, startM] = filters.singleStartTime
      ? filters.singleStartTime.split(":").map(Number)
      : [0, 0];
    const [endH, endM] = filters.singleEndTime
      ? filters.singleEndTime.split(":").map(Number)
      : [23, 59];
    activeFilters.startDate = formatISOWithTz(
      filters.singleDate,
      startH,
      startM,
    );
    activeFilters.endDate = formatISOWithTz(
      filters.singleDate,
      endH,
      endM,
      endH === 23 && endM === 59 ? 59 : 0,
    );
  } else {
    if (filters?.startDate)
      activeFilters.startDate = formatISOWithTz(filters.startDate, 0, 0);
    if (filters?.endDate)
      activeFilters.endDate = formatISOWithTz(filters.endDate, 23, 59, 59);
  }

  if (filters?.start_duration >= 0 && filters?.end_duration) {
    activeFilters.start_duration = filters?.start_duration;
    activeFilters.end_duration = filters.end_duration;
  }
  if (filters?.endedReason) activeFilters.endedReason = filters?.endedReason;

  if (includeStatus && filters?.status?.length > 0)
    activeFilters.status = filters?.status;

  if (includeAssistant && filters?.assistant)
    activeFilters.assistant = filters?.assistant;

  if (Array.isArray(filters.structureFilters)) {
    const validFilters = filters.structureFilters.filter(
      (f) => f.field && f.value !== "",
    );
    if (validFilters.length) {
      activeFilters.structure_data = validFilters.reduce((acc, f) => {
        acc[f.field] = f.value;
        return acc;
      }, {});
    }
  }

  if (
    filters?.success_evaluation !== null &&
    filters?.success_evaluation !== undefined
  )
    activeFilters.success_evaluation = filters.success_evaluation;

  if (filters?.call_direction) {
    activeFilters.call_direction = filters.call_direction;
  }

  return activeFilters;
};
