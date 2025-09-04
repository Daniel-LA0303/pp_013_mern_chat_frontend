import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthProvider";
import io from "socket.io-client";
const socketContext = createContext();

// it is a hook.
export const useSocketContext = () => {
  return useContext(socketContext);
};


export const SocketProvider = ({ children }) => {

  // socket
  const [socket, setSocket] = useState(null);

  // users online
  const [onlineUsers, setOnlineUsers] = useState([]);

  // auth user
  const [authUser] = useAuth();


  useEffect(() => {
      // get users online if there is a auth user
    if (authUser) {
      const socket = io("http://localhost:4002", {
        query: {
          userId: authUser.user._id,
        },
      });
      setSocket(socket);
      socket.on("getOnlineUsers", (users) => {
        setOnlineUsers(users);
      });
      return () => socket.close();
    } else {

      // if there isn't a auth user we close connection
      if (socket) {
        socket.close();
        setSocket(null);
      }
    }
  }, [authUser]);


  return (
    <socketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </socketContext.Provider>
  );
};
