import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import TopicRead from "./pages/TopicRead";
import Quiz from "./pages/Quiz";
import Certificate from "./pages/Certificate";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/"       element={<Navigate to="/login" replace />} />
        <Route path="/login"  element={<Home />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected routes - login joie */}
        <Route path="/topics"      element={<ProtectedRoute><TopicRead /></ProtectedRoute>} />
        <Route path="/topic-read"  element={<ProtectedRoute><TopicRead /></ProtectedRoute>} />
        <Route path="/quiz"        element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
        <Route path="/certificate" element={<ProtectedRoute><Certificate /></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;