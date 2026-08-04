import { useEffect, useMemo, useRef } from "react";
import { FiUser } from "react-icons/fi";
import { RiRobot3Line } from "react-icons/ri";

const Message = ({ role, transcript }) => {
  if (!transcript) {
    return null;
  }

  const isUser = role === "user";

  const containerClasses = `${isUser ? "justify-end" : "justify-start"}`;
  const innerClasses = `${isUser ? "flex-row-reverse" : ""}`;
  const avatarClasses =
    "flex items-center justify-center border min-w-8 min-h-8 rounded-full text-base flex-shrink-0 text-foreground";
  const messageClasses = isUser
    ? "bg-secondary border-border"
    : "bg-muted border-border";

  return (
    <div className={`flex gap-3 ${containerClasses}`}>
      <div className={`flex items-start gap-2 max-w-[80%] ${innerClasses}`}>
        <div className={`${avatarClasses} ${messageClasses}`}>
          {isUser ? <FiUser /> : <RiRobot3Line />}
        </div>
        <div className={`p-3 rounded-lg border ${messageClasses}`}>
          <div className="text-foreground text-xs sm:text-base">
            {transcript}
          </div>
        </div>
      </div>
    </div>
  );
};

const Transcripts = ({ transcripts, current }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [transcripts?.length, current]);

  const messages = useMemo(() => {
    const list = [...(transcripts || [])];
    if (current && current.transcript) {
      list.push(current);
    }
    return list;
  }, [transcripts, current]);

  return (
    <div className="space-y-3 h-full">
      {messages?.map((msg, index) => (
        <Message key={index} {...msg} />
      ))}
      <div ref={bottomRef} />
    </div>
  );
};

export default Transcripts;
