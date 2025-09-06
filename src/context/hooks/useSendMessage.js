import React, { useState } from "react";
import useConversation from "../../statemanage/useConversation.js";
import axios from "axios";
import { useSocketContext } from "../SocketContext.jsx";
import { useAuth } from "../AuthProvider.jsx";


const useSendMessage = () => {

  // Tracks whether messages are currently being fetched for UI feedback
  const [loading, setLoading] = useState(false);

    const { allUsers, addUser, prependUser, authUser } = useAuth();

  const { socket } = useSocketContext()

  // state zustand
  const { messages, setMessage, selectedConversation } = useConversation();

  // function to send messages

  // *******************************************
  // SE ENCARGA DE ENVIAR LOS MENSAJES NUEVOS
  // *******************************************
  const sendMessages = async (message) => {

    setLoading(true);
    try {
      const res = await axios.post(
        `/api/message/send/${selectedConversation._id}`,
        { message },
        {
          headers: {
            Authorization: `Bearer ${authUser.token}`,
          },
        });

      // set new message to conversation
      setMessage([...messages, res.data]);

      /// estaba mal esto
      // if (socket) {
      //   socket.emit("sendMessage", {
      //     senderId: res.data.senderId,
      //     receiverId: res.data.receiverId,
      //     message: res.data.message,
      //     conversationId: res.data.conversationId,
      //   });
      // }

      setLoading(false);
    } catch (error) {
      console.log("Error in send messages", error);
      setLoading(false);
    }
  };
  return { loading, sendMessages };
};

export default useSendMessage;
