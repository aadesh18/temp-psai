
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import SettingsLayout from '@/components/settings/SettingsLayout';
import AccountSettings from '@/components/settings/AccountSettings';
import OrganizationSettings from '@/components/settings/OrganizationSettings';
import NotificationSettings from '@/components/settings/NotificationSettings';
import SecuritySettings from '@/components/settings/SecuritySettings';
import IntegrationSettings from '@/components/settings/IntegrationSettings';
import AppearanceSettings from '@/components/settings/AppearanceSettings';
import DataSettings from '@/components/settings/DataSettings';
import BillingSettings from '@/components/settings/BillingSettings';
import SettingsOverview from '@/components/settings/SettingsOverview';

const Settings = () => {
  return (
    <Routes>
      <Route path="/" element={<SettingsLayout />}>
        <Route index element={<SettingsOverview />} />
        <Route path="account" element={<AccountSettings />} />
        <Route path="organization" element={<OrganizationSettings />} />
        <Route path="notifications" element={<NotificationSettings />} />
        <Route path="security" element={<SecuritySettings />} />
        <Route path="integrations" element={<IntegrationSettings />} />
        <Route path="appearance" element={<AppearanceSettings />} />
        <Route path="data" element={<DataSettings />} />
        <Route path="billing" element={<BillingSettings />} />
      </Route>
    </Routes>
  );
};

export default Settings;
