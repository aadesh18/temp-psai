
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import WorkOrderKanban from '@/components/work-orders/WorkOrderKanban';
import WorkOrderDetail from '@/components/work-orders/WorkOrderDetail';
import NewWorkOrder from '@/components/work-orders/NewWorkOrder';

const WorkOrders = () => (
  <Routes>
    <Route index element={<WorkOrderKanban />} />
    <Route path="new" element={<NewWorkOrder />} />
    <Route path=":id" element={<WorkOrderDetail />} />
  </Routes>
);

export default WorkOrders;
