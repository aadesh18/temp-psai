import React from "react";
import { Routes, Route } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { FullPageSpinner } from "@/components/ui/loading-spinner";
import NotFound from "@/pages/NotFound";

// Route modules
import { CoreRoutes } from "./routes/CoreRoutes";
import { PropertyRoutes } from "./routes/PropertyRoutes";
import { VendorRoutes } from "./routes/VendorRoutes";
import { MaintenanceRoutes } from "./routes/MaintenanceRoutes";
import { EmergencyRoutes } from "./routes/EmergencyRoutes";
import { ManagementRoutes } from "./routes/ManagementRoutes";
import { TenantRoutes } from "./routes/TenantRoutes";
import { AIRoutes } from "./routes/AIRoutes";

const AppRoutes = () => {
  console.log('[AppRoutes] render');
  const { loading, user, login } = useAuth();
  console.log('[AppRoutes] loading =', loading);
  
  // Show loading spinner while auth is being determined
  if (loading) {
    console.log("[AppRoutes] showing spinner");
    return <FullPageSpinner message="Initializing application..." />;
  }

  return (
    <Routes>
      {CoreRoutes({ user, login })}
      {PropertyRoutes()}
      {VendorRoutes()}
      {MaintenanceRoutes()}
      {EmergencyRoutes()}
      {ManagementRoutes()}
      {TenantRoutes()}
      {AIRoutes()}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
