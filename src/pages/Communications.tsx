
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CommunicationsHub from '@/components/communications/CommunicationsHub';
import EnhancedCommunicationsHub from '@/components/communications/enhanced/EnhancedCommunicationsHub';
import MessageThread from '@/components/communications/MessageThread';
import AnalyticsDashboard from '@/components/communications/AnalyticsDashboard';
import EmergencyAlerts from '@/components/communications/EmergencyAlerts';

const Communications = () => (
  <Routes>
    <Route index element={<EnhancedCommunicationsHub />} />
    <Route path="legacy" element={<CommunicationsHub />} />
    <Route path="thread/:threadId" element={<MessageThread />} />
    <Route path="analytics" element={<AnalyticsDashboard />} />
    <Route path="emergency" element={<EmergencyAlerts />} />
  </Routes>
);

export default Communications;
