import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Header, Footer, AiAssistant } from "./components";
import { Home, FullPost, AddPost, Login, Registration, AdminPanel, FullList, Profile } from "./pages";
import { fetchAuthMe } from "./redux/slices/auth";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAuthMe());
  }, [dispatch]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/"              element={<Home />} />
        <Route path="/cars/:id"      element={<FullPost />} />
        <Route path="/cars"          element={<FullList />} />
        <Route path="/cars/:id/edit" element={<AddPost />} />
        <Route path="/add-post"      element={<AddPost />} />
        <Route path="/login"         element={<Login />} />
        <Route path="/register"      element={<Registration />} />
        <Route path="/admin"         element={<AdminPanel />} />
        <Route path="/profile"       element={<Profile />} />
      </Routes>
      <AiAssistant />
      <Footer />
    </>
  );
}

export default App;