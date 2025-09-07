import React, { useState } from "react";
import Left from "./home/Leftpart/Left";
import Right from "./home/Rightpart/Right";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { useAuth } from "./context/AuthProvider";
import { Toaster } from "react-hot-toast";


import { Navigate, Route, Routes } from "react-router-dom";
import ChatLayout from "./components/ChatLayout";



function App() {

  const { authUser, setAuthUser } = useAuth();

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={authUser ? <Navigate to="/chat" /> : <Navigate to="/login" />}
        />

        {/* Chat sin selección */}
        <Route
          path="/chat"
          element={authUser ? <ChatLayout /> : <Navigate to="/login" />}
        />

        {/* Chat con selección */}
        <Route
          path="/chat/:id"
          element={authUser ? <ChatLayout /> : <Navigate to="/login" />}
        />
        <Route
          path="/login"
          element={authUser ? <Navigate to="/" /> : <Login />}
        />
        <Route
          path="/signup"
          element={authUser ? <Navigate to="/" /> : <Signup />}
        />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;













