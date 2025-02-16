import React, { useEffect } from "react";
import useConversation from "../../statemanage/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";
import { use } from "react";
import useGetSocketMessage from "../../context/useGetSocketMessage.js";

function User({ user }) {
  const { selectedConversation, setSelectedConversation } = useConversation();
  const { socket, onlineUsers } = useSocketContext();
  const { notifications, setNotifications } = useGetSocketMessage(); // Importamos las notificaciones

  const isSelected = selectedConversation?._id === user._id;
  const isOnline = onlineUsers.includes(user._id);
  const unreadMessages = notifications[user._id] || 0; // Mensajes no leídos

  const handleSelectConversation = () => {
    setSelectedConversation(user);
    // Limpiar notificaciones si el usuario abre la conversación
    setNotifications((prev) => ({
      ...prev,
      [user._id]: 0,
    }));
  };

  return (
    <div
      className={`mb-1 rounded-md hover:bg-blue-500 hover:rounded-md duration-300 hover:text-white ${
        isSelected ? "bg-blue-500 hover:rounded-md" : "hover:rounded-md"
      }`}
      onClick={handleSelectConversation}
    >
      <div className="flex items-center space-x-4 px-2 py-3 cursor-pointer">
        <div className={`avatar ${isOnline ? "online" : ""}`}>
          <div className="w-10 rounded-full">
            <img src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png" />
          </div>
        </div>
        <p className={`text-lg ${isSelected ? "text-white" : "text-slate-800"}`}>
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

