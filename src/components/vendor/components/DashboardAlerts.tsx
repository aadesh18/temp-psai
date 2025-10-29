import React from 'react';
import AIAlertBanner from './AIAlertBanner';
import OvertimeWarningCard from './OvertimeWarningCard';

interface DashboardAlertsProps {
  aiAlerts?: any[];
  onAcknowledgeAlert?: (alertId: string) => void;
  weeklyHours: number;
  overtimeHours?: number;
  hoursUntilOvertime?: number;
  isOvertimeWeek?: boolean;
}

const DashboardAlerts: React.FC<DashboardAlertsProps> = ({
  aiAlerts = [],
  onAcknowledgeAlert,
  weeklyHours,
  overtimeHours = 0,
  hoursUntilOvertime = 40,
  isOvertimeWeek = false
}) => {
  return (
    <div className="space-y-4">
      {/* AI Alerts Banner */}
      {aiAlerts.length > 0 && onAcknowledgeAlert && (
        <AIAlertBanner 
          alerts={aiAlerts} 
          onAcknowledge={onAcknowledgeAlert} 
        />
      )}

      {/* Overtime Warning Card */}
      {weeklyHours > 30 && (
        <OvertimeWarningCard
          weeklyHours={weeklyHours}
          standardHours={40}
          overtimeHours={overtimeHours}
          hoursUntilOvertime={hoursUntilOvertime}
          isOvertimeWeek={isOvertimeWeek}
        />
      )}
    </div>
  );
};

export default DashboardAlerts;