import { useState } from "react";
import { useAuth } from "../context/AuthProvider";
import { CiLogout } from "react-icons/ci";
import Search from "../home/Leftpart/Search";
import Users from "../home/Leftpart/Users";
import Right from "../home/Rightpart/Right";

function ChatLayout() {

    const [sidebarOpen, setSidebarOpen] = useState(false);
const { authUser, setAuthUser } = useAuth();

  return (
    <div className="flex h-screen w-full max-w-7xl mx-auto">
      
      {/* Sidebar */}
      <div
        className={`
          fixed inset-y-0 left-0 z-30 w-72 bg-[#2a2a2a] p-3 text-white
          transform transition-transform duration-300 ease-in-out
          sm:relative sm:translate-x-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="font-bold text-xl lg:text-2xl text-white">Chats</h1>
            <h2 className="text-sm lg:text-base text-white">
              Welcome <span className="font-bold">{authUser.user.email}</span>
            </h2>
          </div>
          <button onClick={() => setSidebarOpen(false)}>
            <CiLogout className="p-2 hover:bg-blue-500 rounded-lg duration-300 text-4xl lg:text-5xl" />
          </button>
        </div>

        <Search />
        <div className="flex-1 overflow-y-auto mt-3">
          <Users onSelect={() => setSidebarOpen(false)} />
        </div>
      </div>

      {/* Overlay en móvil cuando el sidebar está abierto */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black bg-opacity-50 sm:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <Right openSidebar={() => setSidebarOpen(true)} />
      </div>
    </div>

  );
}

export default ChatLayout;