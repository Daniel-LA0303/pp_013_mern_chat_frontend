import React from "react";

function Message({ message }) {

  // console.log(message);

  // we get auth user
  const authUser = JSON.parse(localStorage.getItem("ChatApp"));

  // we check if the message is from the auth user
  const itsMe = (message.senderId._id || message.senderId) === authUser.user._id;

  // we set chat bubble position and color
  const chatName = itsMe ? " chat-end" : "chat-start";

  // we set chat bubble color
  const chatColor = itsMe ? "bg-blue-500 text-white" : "bg-white text-slate-900";

  // we set message time
  const createdAt = new Date(message.createdAt);

  // we format the time
  const formattedTime = createdAt.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    // we render the message
    <div>
      <div className="p-1">
        <div className={`chat ${chatName} flex flex-col`}>
          <span className="text-sm font-semibold text-white">
            {message.senderId.fullname}
          </span>
          <div className={`chat-bubble  ${chatColor}`}>
            {message.message}
          </div>
          <div className="chat-footer text-white">{formattedTime}</div>
        </div>
      </div>
    </div>
  );
}

export default Message;
