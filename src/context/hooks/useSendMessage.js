import React, { useState } from "react";
import useConversation from "../../statemanage/useConversation.js";
import axios from "axios";


const useSendMessage = () => {

  // Tracks whether messages are currently being fetched for UI feedback
  const [loading, setLoading] = useState(false);

  // state zustand
  const { messages, setMessage, selectedConversation } = useConversation();

  // function to send messages
  const sendMessages = async (message) => {

    setLoading(true);
    try {
      const res = await axios.post(
        `/api/message/send/${selectedConversation._id}`,
        { message }
      );

      // set new message to conversation
      setMessage([...messages, res.data]);
      setLoading(false);
    } catch (error) {
      console.log("Error in send messages", error);
      setLoading(false);
    }
  };
  return { loading, sendMessages };
};

export default useSendMessage;
