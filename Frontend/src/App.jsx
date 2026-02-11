import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./Pages/LoginPage";
import ProjectsPage from "./Pages/ProjectPage";
import ProjectDetailsPage from "./Pages/ProjectDetailsPage";
import ProtectedRoute from "./Components/ProtectedRoute";
import ProtectedLayout from "./Components/ProtectedLayout";
import { AuthProvider } from "./Auth/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route path="/" element={
            <ProtectedLayout>
              <ProtectedRoute>
                <ProjectsPage />
              </ProtectedRoute>
            </ProtectedLayout>
          } />

          <Route path="/projects/:id" element={
            <ProtectedLayout>
              <ProtectedRoute>
                <ProjectDetailsPage />
              </ProtectedRoute>
            </ProtectedLayout>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
