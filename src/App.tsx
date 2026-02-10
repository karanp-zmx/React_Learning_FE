import type { JSX } from "react";
import "react-toastify/dist/ReactToastify.css";

import Login from "./components/Login";
import { ToastContainer } from "react-toastify";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";
import ErrorBoundary from "./components/ErrorBoundary";

function App(): JSX.Element {
  return (
    <>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/adminDashboard" element={<AdminDashboard />} />
          <Route path="/userDashboard" element={<UserDashboard />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </ErrorBoundary>

      <ToastContainer></ToastContainer>
    </>
  );
}

export default App;
