
import { Routes, Route } from 'react-router-dom';
import MaintenanceHub from '@/components/maintenance/MaintenanceHub';
import PredictiveDashboard from '@/components/maintenance/PredictiveDashboard';
import TenantPortal from '@/components/maintenance/TenantPortal';
import VendorManagement from '@/components/maintenance/VendorManagement';
import SmartAnalytics from '@/components/maintenance/SmartAnalytics';
import EquipmentMonitoring from '@/components/maintenance/EquipmentMonitoring';
import VirtualNameTagDemo from '@/components/maintenance/VirtualNameTagDemo';
import TechNavigatorPro from '@/components/field-tech/TechNavigatorPro';
import TeamDispatchSystem from '@/components/maintenance/TeamDispatchSystem';

const Maintenance = () => (
  <Routes>
    <Route index element={<MaintenanceHub />} />
    <Route path="predictive" element={<PredictiveDashboard />} />
    <Route path="tenant-portal" element={<TenantPortal />} />
    <Route path="vendors" element={<VendorManagement />} />
    <Route path="analytics" element={<SmartAnalytics />} />
    <Route path="equipment" element={<EquipmentMonitoring />} />
    <Route path="virtual-name-tag" element={<VirtualNameTagDemo />} />
    <Route path="field-navigator" element={<TechNavigatorPro />} />
    <Route path="team-dispatch" element={<TeamDispatchSystem />} />
  </Routes>
);

export default Maintenance;
