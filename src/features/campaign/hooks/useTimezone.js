import { useState, useEffect, useMemo } from "react";
import moment from "moment-timezone";

export const useTimezone = () => {
  const [timezoneSearch, setTimezoneSearch] = useState("");
  const [filteredTimezones, setFilteredTimezones] = useState([]);

  const timezones = useMemo(() => moment.tz.names(), []);

  const timezoneOffsets = useMemo(() => {
    return timezones.map((timezone) => {
      const dateInTimezone = moment.tz(new Date(), timezone);
      const offsetInMinutes = dateInTimezone.utcOffset();
      const offsetHours = Math.floor(offsetInMinutes / 60);
      const offsetMinutes = Math.abs(offsetInMinutes % 60);
      const offsetString = `${offsetHours >= 0 ? "+" : "-"}${Math.abs(
        offsetHours
      )
        .toString()
        .padStart(2, "0")}:${offsetMinutes.toString().padStart(2, "0")}`;
      return { timezone, offset: offsetString };
    });
  }, [timezones]);

  useEffect(() => {
    setFilteredTimezones(
      timezoneOffsets.filter(({ timezone, offset }) => {
        const searchLower = timezoneSearch.toLowerCase();
        return (
          timezone.toLowerCase().includes(searchLower) ||
          offset.toLowerCase().includes(searchLower)
        );
      })
    );
  }, [timezoneSearch, timezoneOffsets]);

  return {
    timezoneSearch,
    setTimezoneSearch,
    filteredTimezones,
    timezoneOffsets,
  };
};
