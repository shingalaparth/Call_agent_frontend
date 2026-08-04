import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";

const initialState = {
  events: { loading: false, data: [] },
};

export const fetchCalendarEventsApi =
  (startDate, endDate, userId) => async (dispatch) => {
    try {
      dispatch(calendarState([{ key: "events.loading", value: true }]));

      const queryParams = new URLSearchParams();
      if (startDate) queryParams.append("start_time", startDate);
      if (endDate) queryParams.append("end_time", endDate);

      const response = await fetch(
        `${
          import.meta.env.VITE_TOOL_URL
        }/calendar/get-events?${queryParams.toString()}`,
        { method: "GET", headers: { workspace: userId } }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch events");
      }

      const data = await response.json();

      const formattedEvents = (data?.events || []).map((event) => {
        const isAllDay = !!event.start.date;

        return {
          title: event.summary || "No Title",
          start: isAllDay ? event.start.date : event.start.dateTime,
          end: isAllDay ? event.end.date : event.end.dateTime,
          allDay: isAllDay,
          extendedProps: {
            description: event.description || "",
            location: event.location || "",
            category: event.category || "personal",
            priority: event.priority || "normal",
            attendees: event.attendees || [],
            organizer: event.organizer || {},
            status: event.status || "confirmed",
            originalEvent: event,
          },
        };
      });

      dispatch(
        calendarState([
          { key: "events.loading", value: false },
          { key: "events.data", value: formattedEvents },
        ])
      );

      return response;
    } catch (error) {
      dispatch(calendarState([{ key: "events.loading", value: false }]));
      console.error("Error fetching events:", error);
    }
  };

const calendarSlice = createSlice({
  name: "calendar",
  initialState: initialState,
  reducers: {
    calendarState: (state, { payload }) => {
      if (Array.isArray(payload)) {
        for (const obj of payload) {
          _.set(state, obj.key, obj.value);
        }
      } else {
        _.set(state, payload.key, payload.value);
      }
    },
  },
});

export const { calendarState } = calendarSlice.actions;

const { reducer } = calendarSlice;

export default reducer;
