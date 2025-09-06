import React, { createContext, useContext, useState } from "react";
import Cookies from "js-cookie";


export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const initialUserState = Cookies.get("jwt") || localStorage.getItem("ChatApp");

  // parse the user data and storing in state.
  const [authUser, setAuthUser] = useState(
    initialUserState ? JSON.parse(initialUserState) : undefined
  );

    const [allUsers, setAllUsers] = useState([]);

  // Función para agregar un usuario nuevo
  const addUser = (user) => {
    setAllUsers((prev) => {
      if (!prev.find((u) => u._id === user._id)) {
        return [...prev, user];
      }
      return prev;
    });
  };

  const prependUser = (user) => {
  setAllUsers((prev) => {
    if (!prev.find((u) => u._id === user._id)) {
      return [user, ...prev]; // agrega al principio
    }
    return prev;
  });
};


  return (
    <AuthContext.Provider 
          value={{
        authUser,
        setAuthUser,
        allUsers,
        setAllUsers,
        addUser,
        prependUser
      }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
