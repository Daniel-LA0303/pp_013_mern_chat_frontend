import React, { useState } from "react";
import { IoSend } from "react-icons/io5";
import useSendMessage from "../../context/useSendMessage.js";

function Typesend() {
  const [message, setMessage] = useState("");
  const { loading, sendMessages } = useSendMessage();

  const handleSubmit = async (e) => {
    console.log(e);
    e.preventDefault();
    await sendMessages(message);
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit}
      className="mx-4 rounded-md"
    >
      <div className="flex items-center space-x-1 h-[7vh]  bg-white p-2 rounded-md">
        <div className=" w-full ">
          <input
            type="text"
            placeholder="Type here"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex items-center w-full py-1 px-1 rounded-xl grow outline-none bg-white text-slate-600"
          />
        </div>
        <div className="bg-blue-500 hover:bg-blue-300 rounded-lg duration-300 h-full flex items-center cursor-pointer">
          <button className="mx-2">
            <IoSend className="text-2xl mt-0 text-white" />
          </button>
        </div>
      </div>
    </form>
  );
}

export default Typesend;
