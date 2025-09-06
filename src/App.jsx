import React from "react";
import Left from "./home/Leftpart/Left";
import Right from "./home/Rightpart/Right";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { useAuth } from "./context/AuthProvider";
import { Toaster } from "react-hot-toast";


import { Navigate, Route, Routes } from "react-router-dom";

function ChatLayout() {
  return (
    <div className="flex h-[100vh] items-center m-auto w-[98vw] md:w-[95vw] lg:w-[80vw]">
      <Left />
      <Right />
    </div>
  );
}

function App() {

  const {authUser, setAuthUser} = useAuth();

  console.log(authUser);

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













