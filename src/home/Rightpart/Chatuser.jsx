import React from "react";
import useConversation from "../../statemanage/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";
import { CiMenuFries } from "react-icons/ci";

function Chatuser({ openSidebar }) {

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
    <div className="bg-[#2a2a2a] p-2 h-16 md:h-20 flex items-center space-x-3 md:space-x-4 duration-300 shadow-md rounded-md text-white">
      <button
        className="sm:hidden mr-2 p-1 rounded hover:bg-gray-200"
        onClick={openSidebar}
      >
        <CiMenuFries className="text-xl " />
      </button>
      {/* Avatar */}
      <div>
        <div className={`avatar ${isOnline ? "online" : ""}`}>
          <div className="w-10 sm:w-12 md:w-14 rounded-full cursor-pointer">
            <img
              src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
              alt="user avatar"
            />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col">
        <h1 className="text-sm sm:text-base md:text-lg font-medium cursor-pointer truncate ">
          {selectedConversation.email}
        </h1>
        <span className="text-xs sm:text-sm md:text-base">
          {getOnlineUsersStatus(selectedConversation._id)}
        </span>
      </div>
    </div>
  );
}

export default Chatuser;
