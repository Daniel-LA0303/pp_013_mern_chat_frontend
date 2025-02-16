import React, { useEffect, useState } from "react";
import { useSocketContext } from "./SocketContext";
import useConversation from "../statemanage/useConversation.js";
import sound from "../assets/notification.mp3";
import axios from "axios";
import Cookies from "js-cookie";

const useGetSocketMessage = () => {
  const { socket } = useSocketContext();
  const { messages, setMessage, selectedConversation, setSelectedConversation } = useConversation();
  const [notifications, setNotifications] = useState({}); // Notificaciones por usuario
  const [unreadMessages, setUnreadMessages] = useState(0); // Contador de mensajes no leídos

  // Obtener los mensajes no leídos al reconectar
  useEffect(() => {
    const fetchUnreadMessages = async () => {

      const token = Cookies.get("jwt");

      try {
        const response = await axios.get("/api/message/unread", {
          credentials: "include",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log("mesnajes no leidos", response);
        
        setUnreadMessages(response.data.unreadMessagesCount);
      } catch (error) {
        console.error("Error al obtener los mensajes no leídos", error);
      }
    };

    fetchUnreadMessages();

    socket.on("newMessage", (newMessage) => {
      const notification = new Audio(sound);
      notification.play();

      if (selectedConversation && newMessage.senderId === selectedConversation._id) {
        // Si el mensaje pertenece a la conversación activa, agrégalo a messages
        setMessage([...messages, newMessage]);
      } else {
        // Si no, incrementamos el contador de notificaciones para ese usuario
        setNotifications((prev) => ({
          ...prev,
          [newMessage.senderId]: (prev[newMessage.senderId] || 0) + 1,
        }));
        // Incrementar el contador global de mensajes no leídos
        setUnreadMessages((prev) => prev + 1);
      }
    });

    return () => {
      socket.off("newMessage");
    };
  }, [socket, messages, selectedConversation, setMessage]);

  const handleSelectConversation = (user) => {
    setSelectedConversation(user);
    // Limpiar notificaciones si el usuario abre la conversación
    setNotifications((prev) => ({
      ...prev,
      [user._id]: 0,
    }));
    // Cuando se seleccione la conversación, restablecer el contador de mensajes no leídos
    setUnreadMessages(0);
  };

  return { notifications, setNotifications, unreadMessages, handleSelectConversation };
};
export default useGetSocketMessage;

