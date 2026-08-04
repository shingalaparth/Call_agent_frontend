import EventModal from "@/features/calendar/components/EventModal";
import { fetchCalendarEventsApi } from "@/features/calendar/store/calendarSlice";
import dayGridPlugin from "@fullcalendar/daygrid";
import FullCalendar from "@fullcalendar/react";
import { Loader } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Calendar = () => {
  const dispatch = useDispatch();
  const calendarRef = useRef(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const currentDateRange = useRef({ start: null, end: null });

  const { workspaceDetail } = useSelector((state) => state.workspace);
  const { events, loading } = useSelector((state) => ({
    events: state.calendar.events.data,
    loading: state.calendar.events.loading,
  }));

  const formatDate = (date, isEndDate = false) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const time = isEndDate ? "23:59:59" : "00:00:00";
    return `${year}-${month}-${day}T${time}Z`;
  };

  const handleDatesSet = (dateInfo) => {
    const currentDate = new Date(dateInfo.view.currentStart);
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const monthStart = new Date(year, month, 1);
    const monthEnd = new Date(year, month + 1, 0);

    const start = formatDate(monthStart);
    const end = formatDate(monthEnd, true);

    if (
      currentDateRange.current.start === start &&
      currentDateRange.current.end === end
    ) {
      return;
    }

    currentDateRange.current = { start, end };

    if (workspaceDetail?.data?._id && isInitialized) {
      dispatch(fetchCalendarEventsApi(start, end, workspaceDetail.data._id));
    }
  };

  const getEventColor = (event) => {
    // You can customize this based on event properties
    if (event.extendedProps?.category) {
      const colors = {
        work: "#3B82F6",
        personal: "#10B981",
        meeting: "#8B5CF6",
        reminder: "#F59E0B",
        urgent: "#EF4444",
      };
      return colors[event.extendedProps.category] || "#6B7280";
    }
    return "#6B7280";
  };

  const renderEventContent = (eventInfo) => {
    const event = eventInfo.event;
    const isAllDay = event.allDay;
    const color = getEventColor(event);

    return (
      <div
        className="flex items-center px-2 py-1 rounded text-white text-xs overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
        style={{ backgroundColor: color }}
        title={`${event.title}${
          event.extendedProps?.description
            ? "\n" + event.extendedProps.description
            : ""
        }`}
      >
        {!isAllDay && (
          <div className="flex-shrink-0 mr-2 font-semibold">
            {eventInfo.timeText}
          </div>
        )}
        <div className="flex-1 truncate font-medium">{event.title}</div>
        {event.extendedProps?.priority === "high" && (
          <div className="flex-shrink-0 ml-1">
            <span className="inline-block w-2 h-2 bg-red-500 rounded-full"></span>
          </div>
        )}
      </div>
    );
  };

  const handleEventClick = (clickInfo) => {
    setSelectedEvent(clickInfo.event);
  };

  const closeEventModal = () => {
    setSelectedEvent(null);
  };

  useEffect(() => {
    if (!isInitialized && calendarRef.current && workspaceDetail?.data?._id) {
      const calendarApi = calendarRef.current.getApi();
      const currentDate = calendarApi.getDate();
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth();

      const monthStart = new Date(year, month, 1);
      const monthEnd = new Date(year, month + 1, 0);

      const start = formatDate(monthStart);
      const end = formatDate(monthEnd, true);

      currentDateRange.current = { start, end };
      dispatch(fetchCalendarEventsApi(start, end, workspaceDetail.data._id));
      setIsInitialized(true);
    }
  }, [dispatch, workspaceDetail?.data?._id, isInitialized]);

  if (loading) {
    return (
      <div className=" h-full flex justify-center items-center z-10">
        <Loader className="animate-spin h-8 w-8 text-[var(--primaryForeground)]" />
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto calendar-style">
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={events}
        eventContent={renderEventContent}
        eventClick={handleEventClick}
        datesSet={handleDatesSet}
        height="auto"
      />
      <EventModal event={selectedEvent} onClose={closeEventModal} />
    </div>
  );
};

export default Calendar;
