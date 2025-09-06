import React, { useEffect, useState } from "react";
import useConversation from "../../statemanage/useConversation.js";
import axios from "axios";
import { useAuth } from "../AuthProvider.jsx";


const useGetMessage = () => {

  // Tracks whether messages are currently being fetched for UI feedback
  const [loading, setLoading] = useState(false);

  // state zustand
  const { messages, setMessage, selectedConversation } = useConversation();

    const { allUsers, addUser, prependUser, authUser } = useAuth();

  // useEffect to get mesages
  useEffect(() => {

    const getMessages = async () => {

      setLoading(true);

      // Check if selectedConversation exists and has an _id
      if (selectedConversation && selectedConversation._id) {

        // we get the messages for the selected conversation
        try {
          const res = await axios.get(
            `/api/message/get/${selectedConversation._id}`,
            {
              credentials: "include",
              headers: {
                Authorization: `Bearer ${authUser.token}`,
              },
        });

          // set messages
          setMessage(res.data);
          setLoading(false);
        } catch (error) {
          console.log("Error in getting messages", error);
          setLoading(false);
        }
      }
    };
    getMessages();

  }, [selectedConversation, setMessage]);


  return { loading, messages };
};

export default useGetMessage;
