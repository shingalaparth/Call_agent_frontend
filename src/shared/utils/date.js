import moment from "moment";

export const formatDate = (utc, fallback = "") => {
  return utc ? moment.utc(utc).local().format("YYYY-MM-DD") : fallback;
};

export const formatTime = (time, date = null, fallback = "") => {
  if (!time) return fallback;

  const referenceDate = date || moment().utc().format("YYYY-MM-DD");
  const utcDateTime = `${referenceDate} ${time}`;

  return moment.utc(utcDateTime).local().format("HH:mm");
};

export const formatDateTime = (utc, fallback = "") => {
  return utc ? moment.utc(utc).local().format("YYYY-MM-DD hh:mm A") : fallback;
};

export const convertDate = (date, fallback = null) => {
  return date ? moment(date).utc().format("YYYY-MM-DD") : fallback;
};

export const convertTime = (time, date = null, fallback = null) => {
  if (!time) return fallback;

  const referenceDate = date || moment().utc().format("YYYY-MM-DD");
  const dateTime = `${referenceDate} ${time}`;

  return moment(dateTime).utc().format("HH:mm");
};

export const formatDuration = (seconds) => {
  const duration = Math.floor(parseFloat(seconds));
  if (Number.isNaN(duration)) {
    return "-";
  }

  if (duration < 60) {
    return `${duration}s`;
  }

  if (duration < 3600) {
    const minutes = Math.floor(duration / 60);
    const remainingSeconds = duration % 60;
    return remainingSeconds
      ? `${minutes}m ${remainingSeconds}s`
      : `${minutes}m`;
  }

  const hours = Math.floor(duration / 3600);
  const remainingMinutes = Math.floor((duration % 3600) / 60);

  return remainingMinutes ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
};

export const formatDurationMinutes = (seconds) => {
  const duration = parseFloat(seconds);

  if (Number.isNaN(duration)) {
    return "-";
  }

  const minutes = duration / 60;

  return `${Number(minutes.toFixed(1))}m`;
};
