import React, { useEffect } from "react";
import useConversation from "../../statemanage/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";
import { use } from "react";
import useGetSocketMessage from "../../context/hooks/useGetSocketMessage.js";
import { useNavigate } from "react-router-dom";

function User({ user, onSelect }) {

  const navigate = useNavigate();

  // state zustand
  const { selectedConversation, setSelectedConversation } = useConversation();

  // context socket to get online users
  const { socket, onlineUsers } = useSocketContext();

  // notifications
  const { notifications, setNotifications } = useGetSocketMessage();

  // we select one user then we paint the messages
  const isSelected = selectedConversation?._id === user._id;

  // Check if the user is online
  const isOnline = onlineUsers.includes(user._id);

  // Count unread messages for the user
  const unreadMessages = notifications[user._id] || 0;

  // Handle user selection
  const handleSelectConversation = () => {

    navigate(`/chat/${user._id}`);


    setSelectedConversation(user);
    setNotifications((prev) => ({
      ...prev,
      [user._id]: 0,
    }));

    if (window.innerWidth < 640) {
      onSelect?.(); // función pasada desde Users → ChatLayout
    }

  };

  return (
    <div
      className={`mb-1 rounded-md hover:bg-blue-500 hover:rounded-md duration-300 hover:text-white ${isSelected ? "bg-blue-500 hover:rounded-md" : "hover:rounded-md"
        }`}
      onClick={handleSelectConversation}
    >
      <div className="flex items-center space-x-4 px-2 py-3 cursor-pointer">
        <div className={`avatar ${isOnline ? "online" : ""}`}>
          <div className="w-10 rounded-full">
            <img src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png" />
          </div>
        </div>
        <p className={`text-lg ${isSelected ? "text-white" : "text-white"}`}>
          {user.email}
        </p>
        {/* Mostrar el contador de mensajes no leídos */}
        {unreadMessages > 0 && (
          <span className="bg-red-500 text-white text-xs rounded-full px-2">
            {unreadMessages}
          </span>
        )}
      </div>
    </div>
  );
}

export default User;

