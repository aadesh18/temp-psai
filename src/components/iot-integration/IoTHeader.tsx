import React from 'react';

interface IoTHeaderProps {
  activeSensors: number;
  criticalAlerts: number;
}

const IoTHeader: React.FC<IoTHeaderProps> = ({ activeSensors, criticalAlerts }) => {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold text-foreground">IoT Integration Hub</h1>
        <p className="text-muted-foreground">Real-time monitoring and automated response system</p>
      </div>
      <div className="flex gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-green-600">{activeSensors}</div>
          <div className="text-sm text-muted-foreground">Active Sensors</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-red-600">{criticalAlerts}</div>
          <div className="text-sm text-muted-foreground">Critical Alerts</div>
        </div>
      </div>
    </div>
  );
};

export default IoTHeader;