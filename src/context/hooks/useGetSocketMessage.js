import React, { useEffect, useState } from "react";
import { useSocketContext } from "../SocketContext.jsx";
import useConversation from "../../statemanage/useConversation.js";
import sound from "../../assets/notification.mp3";
import axios from "axios";
import Cookies from "js-cookie";


// recibe y actualiza la UI en tiempo real.
const useGetSocketMessage = () => {

  // socket 
  const { socket } = useSocketContext();

  // context zustand
  const { messages, setMessage, selectedConversation, setSelectedConversation } = useConversation();

  // notifications by user
  const [notifications, setNotifications] = useState({});

  // count messages that it have been readed
  const [unreadMessages, setUnreadMessages] = useState(0);

  // get messages unread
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
        // console.log("mesnajes no leidos", response);

        setUnreadMessages(response.data.unreadMessagesCount);
      } catch (error) {
        console.error("Error al obtener los mensajes no leídos", error);
      }
    };

    fetchUnreadMessages();


    // *******************************************
    // SE ENCARGA DE ESCUCHAR LOS MENSAJES NUEVOS
    // *******************************************
    // Listen for new incoming messages via socket
    socket.on("newMessage", (newMessage) => {
      // Play notification sound
      const notification = new Audio(sound);
      notification.play();

      // If message belongs to current conversation, add to messages
      if (selectedConversation && newMessage.senderId === selectedConversation._id) {
        setMessage([...messages, newMessage]);
      } else {
        // If message is from another conversation, increment notifications
        setNotifications((prev) => ({
          ...prev,
          [newMessage.senderId]: (prev[newMessage.senderId] || 0) + 1,
        }));

        // Increment total unread messages count
        setUnreadMessages((prev) => prev + 1);
      }
    });

    // Cleanup: remove socket listener on unmount
    return () => {
      socket.off("newMessage");
    };

  }, [socket, messages, selectedConversation, setMessage]);

  /**
   * functions
   */

  // Handle selecting a conversation and resetting its notifications
  // const handleSelectConversation = (user) => {

  //   setSelectedConversation(user);

  //   if (socket) {
  //     socket.emit("joinRoom", { conversationId: user._id });
  //   }


  //   // Reset notifications for this user
  //   setNotifications((prev) => ({
  //     ...prev,
  //     [user._id]: 0,
  //   }));
  //   // Reset unread messages count
  //   setUnreadMessages(0);
  // };



  return { notifications, setNotifications, unreadMessages };
};

export default useGetSocketMessage;

