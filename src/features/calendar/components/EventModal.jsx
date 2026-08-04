const EventModal = ({ event, onClose }) => {
  if (!event) return null;

  const getEventColor = (event) => {
    if (event.extendedProps?.category) {
      const colors = {
        work: '#3B82F6',
        personal: '#10B981',
        meeting: '#8B5CF6',
        reminder: '#F59E0B',
        urgent: '#EF4444'
      };
      return colors[event.extendedProps.category] || '#6B7280';
    }
    return '#6B7280';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-semibold text-gray-900">{event.title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="space-y-3">
          {!event.allDay && (
            <div className="flex items-center text-sm text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {event.start.toLocaleString()} - {event.end?.toLocaleString()}
            </div>
          )}
          
          {event.allDay && (
            <div className="flex items-center text-sm text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              All Day Event
            </div>
          )}

          {event.extendedProps?.category && (
            <div className="flex items-center text-sm text-gray-600">
              <span 
                className="w-3 h-3 rounded-full mr-2" 
                style={{ backgroundColor: getEventColor(event) }}
              ></span>
              {event.extendedProps.category.charAt(0).toUpperCase() + event.extendedProps.category.slice(1)}
            </div>
          )}

          {event.extendedProps?.description && (
            <div className="text-sm text-gray-700">
              <strong>Description:</strong>
              <p className="mt-1">{event.extendedProps.description}</p>
            </div>
          )}

          {event.extendedProps?.location && (
            <div className="flex items-center text-sm text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {event.extendedProps.location}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventModal;
