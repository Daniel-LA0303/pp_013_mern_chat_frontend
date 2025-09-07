import React from "react";

function Message({ message }) {

  // console.log(message);

const authUser = JSON.parse(localStorage.getItem("ChatApp"));
  const itsMe = (message.senderId._id || message.senderId) === authUser.user._id;

  const chatName = itsMe ? "chat-end" : "chat-start";

  // colores ajustados a tema dark
  const chatColor = itsMe 
    ? "bg-blue-500 text-white"       // tu mensaje: azul
    : "bg-[#303030]  text-white";     // mensaje de otros: card oscuro

  const createdAt = new Date(message.createdAt);
  const formattedTime = createdAt.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div>
      <div className="p-1">
        <div className={`chat ${chatName} flex flex-col`}>
          <span className="text-sm font-semibold text-white">
            {message.senderId.fullname}
          </span>
          <div className={`chat-bubble ${chatColor}`}>
            {message.message}
          </div>
          <div className="text-xs chat-footer text-white">{formattedTime}</div>
        </div>
      </div>
    </div>
  );
}

export default Message;
