import React from "react";
import Navbar from "./Navbar";

const ProtectedLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      {children}
    </div>
  );
};

export default ProtectedLayout;
