import React from "react";
import useConversation from "../../statemanage/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";
import { CiMenuFries } from "react-icons/ci";

function Chatuser() {

  // we get state zustand
  const { selectedConversation } = useConversation();

  // we get online users from socket context
  const { onlineUsers } = useSocketContext();

  // if user is online
  const getOnlineUsersStatus = (userId) => {
    return onlineUsers.includes(userId) ? "Online" : "Offline";
  };

  const isOnline = onlineUsers.includes(selectedConversation._id);

  return (
    <div className="bg-white text-slate-600 p-2 h-[10vh] flex items-center space-x-4 hover:bg-blue-500 duration-300 shadow-md rounded-md hover:text-white">
      <div>
        <div  className={`avatar ${isOnline ? "online" : ""} `}>
          <div className="w-14 rounded-full cursor-pointer">
            <img src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png" />
          </div>
        </div>
      </div>
      <div>
        <h1 className="text-xln cursor-pointer">{selectedConversation.email}</h1>
        <span className="text-sm">
          {getOnlineUsersStatus(selectedConversation._id)}
        </span>
      </div>
    </div>
  );
}

export default Chatuser;
