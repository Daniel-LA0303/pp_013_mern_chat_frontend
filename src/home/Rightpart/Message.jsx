import React from "react";

function Message({ message }) {
  const authUser = JSON.parse(localStorage.getItem("ChatApp"));
  const itsMe = message.senderId === authUser.user._id;

  const chatName = itsMe ? " chat-end" : "chat-start";
  const chatColor = itsMe ? "bg-blue-500 text-white" : "bg-white text-slate-900";

  const createdAt = new Date(message.createdAt);
  const formattedTime = createdAt.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <div>
      <div className="p-1">
        <div className={`chat ${chatName}`}>
          <div className={`chat-bubble  ${chatColor}`}>
            {message.message}
          </div>
          <div className="chat-footer text-slate-600">{formattedTime}</div>
        </div>
      </div>
    </div>
  );
}

export default Message;
