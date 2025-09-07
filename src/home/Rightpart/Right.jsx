import React, { useEffect } from "react";
import Chatuser from "./Chatuser";
import Messages from "./Messages";
import Typesend from "./Typesend";
import useConversation from "../../statemanage/useConversation.js";
import { useAuth } from "../../context/AuthProvider.jsx";
import { CiMenuFries } from "react-icons/ci";
import { useParams } from "react-router-dom";
import useGetAllUsers from "../../context/hooks/useGetAllUsers.js";

function Right({ openSidebar }) {

  // we get state zustand
  const { id } = useParams();
  const { selectedConversation, setSelectedConversation } = useConversation();
  const [allUsers] = useGetAllUsers(); // tienes este hook ya en Users

  useEffect(() => {
    if (id && !selectedConversation) {
      const user = allUsers.find((u) => u._id === id);
      if (user) setSelectedConversation(user);
    }
  }, [id, allUsers, selectedConversation, setSelectedConversation]);

  return (
    <div className="w-full h-screen flex flex-col text-gray-300 rounded-md">
      {!selectedConversation ? (
        <NoChatSelected 
          openSidebar={openSidebar}
        />
      ) : (
        <>
          {/* Header del chat */}
          <Chatuser openSidebar={openSidebar} />

          {/* Mensajes: ocupa todo el espacio disponible */}
          <div className="flex-1 overflow-y-auto">
            <Messages />
          </div>

          {/* Input para escribir */}
          <Typesend />
        </>
      )}
    </div>

  );
}

export default Right;

const NoChatSelected = ({ openSidebar }) => {
  const { authUser } = useAuth();
  // console.log(authUser);
  return (
    <div className="relative flex h-screen items-center justify-center">
      {/* Botón móvil para abrir sidebar */}
      <button
        className="sm:hidden absolute left-5 top-5 p-2 rounded-md bg-gray-700 text-white hover:bg-blue-500"
        onClick={openSidebar}
      >
        <CiMenuFries className="text-xl" />
      </button>

      <h1 className="text-center px-4">
        Welcome{" "}
        <span className="font-semibold text-xl">{authUser.user.fullname}</span>
        <br />
        No chat selected, please start conversation by selecting anyone from your contacts
      </h1>
    </div>
  );
};
