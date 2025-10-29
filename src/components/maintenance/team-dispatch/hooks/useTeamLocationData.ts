
import { useMemo } from 'react';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';

export const useTeamLocationData = (teamMembers: MaintenanceTeamMember[]) => {
  // Add mock locations to team members for demo purposes
  const teamMembersWithLocations = useMemo(() => {
    return teamMembers.map((member, index) => ({
      ...member,
      current_location: member.current_location || {
        lat: 40.7128 + (index * 0.01) - 0.02,
        lng: -74.0060 + (index * 0.01) - 0.02,
        timestamp: new Date().toISOString()
      }
    }));
  }, [teamMembers]);

  const handleLocationUpdate = (position: GeolocationPosition) => {
    console.log('Location updated:', position);
    // The location service handles updating the database
    // The real-time subscription will update the UI automatically
  };

  return {
    teamMembersWithLocations,
    handleLocationUpdate
  };
};
