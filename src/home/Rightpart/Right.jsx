import React, { useEffect } from "react";
import Chatuser from "./Chatuser";
import Messages from "./Messages";
import Typesend from "./Typesend";
import useConversation from "../../statemanage/useConversation.js";
import { useAuth } from "../../context/AuthProvider.jsx";
import { CiMenuFries } from "react-icons/ci";
import { useParams } from "react-router-dom";
import useGetAllUsers from "../../context/hooks/useGetAllUsers.js";

function Right() {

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
    <div className="w-full h-[94vh] text-gray-300 rounded-md">
      {!selectedConversation ? (
        <NoChatSelected />
      ) : (
        <>
          <Chatuser />
          <div className="flex-1 overflow-y-auto" style={{ maxHeight: "calc(87vh - 10vh)" }}>
            <Messages />
          </div>
          <Typesend />
        </>
      )}
    </div>
  );
}

export default Right;

const NoChatSelected = () => {
  const {authUser} = useAuth();
  // console.log(authUser);
  return (
    <>
      <div className="relative">
        <label
          htmlFor="my-drawer-2"
          className="btn btn-ghost drawer-button lg:hidden absolute left-5"
        >
          <CiMenuFries className="text-white text-xl" />
        </label>
        <div className="flex h-screen items-center justify-center">
          <h1 className="text-center">
            Welcome{" "}
            <span className="font-semibold text-xl">
              {authUser.user.fullname}
            </span>
            <br />
            No chat selected, please start conversation by selecting anyone to
            your contacts
          </h1>
        </div>
      </div>
    </>
  );
};
