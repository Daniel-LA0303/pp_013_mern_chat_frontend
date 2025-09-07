import React, { useState } from "react";
import { IoSend } from "react-icons/io5";
import useSendMessage from "../../context/hooks/useSendMessage.js";

function Typesend() {

  // we set message state
  const [message, setMessage] = useState("");

  const [sending, setSending] = useState(false);

  // we get loading and sendMessages from the custom hook
  const { loading, sendMessages } = useSendMessage();

  // we handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending || !message.trim()) return; // evita doble envío
    setSending(true);
    await sendMessages(message);
    setMessage("");
    setSending(false);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-md">
      <div className="flex items-center space-x-1 sm:space-x-2 bg-[#2a2a2a] p-1 sm:p-2 rounded-md shadow">

        {/* Input */}
        <div className="w-full">
          <input
            type="text"
            placeholder="Type here"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex items-center w-full py-1 px-2 rounded-xl grow outline-none bg-[#2a2a2a] text-white text-base sm:text-base"
          />
        </div>

        {/* Botón */}
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-400 rounded-lg duration-300 flex items-center justify-center px-2 sm:px-3 py-2"
        >
          <IoSend className="text-lg sm:text-xl md:text-2xl text-white" />
        </button>


      </div>
    </form>


  );
}

export default Typesend;
