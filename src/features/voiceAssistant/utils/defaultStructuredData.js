import { STRUCTURED_DATA_TYPE } from "@/features/voiceAssistant/utils/types";

export const DEFAULT_STRUCTURED_DATA = {
  callConnected: {
    type: STRUCTURED_DATA_TYPE.boolean,
    description:
      "You are a professional call status evaluator. Analyze the attached call recording and return true only if a live person answered and there was real two-way conversation. If the call went to voicemail, automated message, IVR, ring-tone, greeting, silence, or anything without a live response, return false. Output only true or false.",
    required: true,
  },
  customerEngaged: {
    type: STRUCTURED_DATA_TYPE.boolean,
    description:
      "You are a professional conversation engagement evaluator. Analyze the attached call recording and return true only if the customer did not disconnect abruptly at the beginning and continued engaging in the conversation for at least a few meaningful exchanges; otherwise return false. Output only true or false.",
    required: true,
  },
  customerConflict: {
    type: STRUCTURED_DATA_TYPE.string,
    description:
      "You are a strict detector of customer–assistant conflict. Analyze the attached call recording and be highly selective: return 'None' if no real conflict occurred, but if a conflict DID occur, return the exact conflict moment word-for-word from the transcript (no rewriting, no summarizing), only when the customer clearly shows frustration, argues, strongly disagrees, or directly challenges the assistant.",
    required: true,
  },
  callbackScheduled: {
    type: STRUCTURED_DATA_TYPE.boolean,
    description:
      "You are a callback intent evaluator. Listen to the call recording and determine if the customer mentioned, discussed, or referred to a callback in any way, including giving a time for the callback such as after a few minutes, at a specific hour, tomorrow, or on any date or time. If the customer brings up anything related to a callback, return true; otherwise, return false.",
    required: true,
  },
  triggerAgenticWhatsapp: {
    type: STRUCTURED_DATA_TYPE.boolean,
    description:
      "You are a professional call-recording evaluator; return true only if the assistant clearly mentions sending anything to the customer on WhatsApp (such as a message, link, details, or any content), otherwise return false.",
    required: true,
  },
  callbackTime: {
    type: STRUCTURED_DATA_TYPE.string,
    description:
      "You are a professional callback scheduler. Listen to the attached call recording from start to end and extract the callback date and time ONLY if the customer explicitly requests a callback. If multiple dates or times are mentioned, intelligently select the FINAL agreed one. \n\nIf the customer provides an exact or fixed date/time (e.g., 'at 5 pm', '17:30', '31st Dec', 'Monday at 10 am'), output in the format: 'Constant, HH:MM, DD/MM/YYYY'. \n\nIf the customer provides a relative time reference (e.g., 'in 5 minutes', 'after 2 hours', 'tomorrow', 'next Monday', 'tonight', 'noon', 'midnight'), resolve it intelligently and output in the format: 'Relative, HH:MM, DD/MM/YYYY'. \n\nIf the customer requests a callback but does NOT specify any time, intelligently infer the most appropriate time based on context and normal waking/working hours, and output using the 'Relative' format. \n\nIf callback intent is vague, unclear, or absent, return 'None'.",
    required: true,
  },
  contentWorthy: {
    type: STRUCTURED_DATA_TYPE.string,
    description:
      "You are a strict social-media moment evaluator; analyze the attached call recording and return 'None' unless a genuinely content-worthy moment occurs—such as the assistant clearly outsmarting the customer, a surprising twist, or a naturally funny exchange; if such a notable moment DOES occur, return the exact spoken incident word-for-word (no summaries, no rewriting, no interpretation).",
    required: true,
  },
  calendarMeetingScheduled: {
    type: STRUCTURED_DATA_TYPE.boolean,
    description:
      "You are a professional meeting scheduler evaluator. Analyze the attached call recording and return true only if a calendar meeting was scheduled, discussed, or confirmed during the conversation. If the customer or assistant mentions scheduling, booking, or setting up a meeting with a specific or approximate time, return true; otherwise, return false. Output only true or false.",
    required: true,
  },
  calendarMeetingTime: {
    type: STRUCTURED_DATA_TYPE.string,
    description:
      "You are a professional meeting-time scheduler. Listen to the attached call recording and extract the meeting date and time ONLY if the customer clearly specifies or discusses scheduling a meeting. If multiple dates or times are mentioned, intelligently select the FINAL agreed one. \n\nIf the customer provides an exact or fixed date/time (e.g., 'at 5 pm', '17:30', '31st Dec', 'Monday at 10 am'), output in the format: 'Constant, HH:MM, DD/MM/YYYY'. \n\nIf the customer provides a relative time reference (e.g., 'in 5 minutes', 'after 2 hours', 'tomorrow', 'next Monday', 'tonight', 'noon', 'midnight'), resolve it intelligently and output in the format: 'Relative, HH:MM, DD/MM/YYYY'. \n\nIf the customer requests a meeting but does NOT specify any time, intelligently infer the most appropriate time based on normal working hours and conversational context, and output using the 'Relative' format. \n\nIf meeting intent is vague, unclear, or absent, return 'None'.",
    required: true,
  },
};
