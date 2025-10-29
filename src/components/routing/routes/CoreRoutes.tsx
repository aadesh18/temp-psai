import React from 'react';
import { Route } from 'react-router-dom';
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';
import { NonVendorRoute } from '../RouteWrappers';
import { RoleBasedRedirect } from '../RoleBasedRedirect';

interface CoreRoutesProps {
  user: any;
  login: (email: string, password: string) => Promise<void>;
}

export const CoreRoutes = ({ user, login }: CoreRoutesProps) => {
  return (
    <>
      <Route path="/" element={user ? <RoleBasedRedirect user={user} /> : <Login onLogin={login} />} />
      <Route path="/dashboard" element={
        <NonVendorRoute>
          <Dashboard />
        </NonVendorRoute>
      } />
    </>
  );
};