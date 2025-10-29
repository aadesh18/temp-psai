import React from 'react';
import EmergencyDispatch from '../maintenance/team-dispatch/EmergencyDispatch';
import PriorityAssignment from '../maintenance/vendor-ecosystem/PriorityAssignment';
import AllHandsProtocol from '../maintenance/vendor-ecosystem/AllHandsProtocol';
import { EmergencyModalState } from '@/types/vendor-ecosystem-dashboard';

interface EmergencyModalsProps {
  modals: EmergencyModalState;
  onCloseModal: (modalType: keyof EmergencyModalState) => void;
}

const EmergencyModals: React.FC<EmergencyModalsProps> = ({ modals, onCloseModal }) => {
  return (
    <>
      {modals.showEmergencyDispatch && (
        <EmergencyDispatch onClose={() => onCloseModal('showEmergencyDispatch')} />
      )}
      
      {modals.showPriorityAssignment && (
        <PriorityAssignment onClose={() => onCloseModal('showPriorityAssignment')} />
      )}
      
      {modals.showAllHandsProtocol && (
        <AllHandsProtocol onClose={() => onCloseModal('showAllHandsProtocol')} />
      )}
    </>
  );
};

export default EmergencyModals;