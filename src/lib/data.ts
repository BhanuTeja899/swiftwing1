export type Drone = {
  id: string;
  model: string;
  status: 'Idle' | 'In-Flight' | 'Charging' | 'Maintenance';
  battery: number;
  location: string;
  maintenanceDue: string;
};

export const fleetData: Drone[] = [
  { id: 'SW-001', model: 'SkyHopper-Pro', status: 'Idle', battery: 98, location: 'Warehouse A', maintenanceDue: '2024-08-15' },
  { id: 'SW-002', model: 'AeroSwift-X', status: 'In-Flight', battery: 62, location: 'En route to Downtown', maintenanceDue: '2024-09-01' },
  { id: 'SW-003', model: 'SkyHopper-Pro', status: 'Charging', battery: 45, location: 'Warehouse B', maintenanceDue: '2024-08-22' },
  { id: 'SW-004', model: 'Nova-Carrier', status: 'Maintenance', battery: 100, location: 'Repair Bay 1', maintenanceDue: '2024-07-30' },
  { id: 'SW-005', model: 'AeroSwift-X', status: 'Idle', battery: 100, location: 'Warehouse A', maintenanceDue: '2024-09-10' },
  { id: 'SW-006', model: 'Nova-Carrier', status: 'Idle', battery: 95, location: 'Warehouse C', maintenanceDue: '2024-10-05' },
  { id: 'SW-007', model: 'SkyHopper-Pro', status: 'In-Flight', battery: 78, location: 'En route to North Suburbs', maintenanceDue: '2024-09-18' },
  { id: 'SW-008', model: 'AeroSwift-X', status: 'Charging', battery: 81, location: 'Warehouse A', maintenanceDue: '2024-11-01' },
];

export type Delivery = {
  orderId: string;
  customer: string;
  startLocation: string;
  endLocation: string;
  status: 'Pending' | 'Optimizing Route' | 'In-Flight' | 'Delivered' | 'Failed';
};

export const deliveries: Delivery[] = [
    { orderId: 'SWD-83K42', customer: 'John Doe', startLocation: 'Warehouse A', endLocation: '123 Maple St', status: 'In-Flight' },
    { orderId: 'SWD-91N05', customer: 'Jane Smith', startLocation: 'Warehouse B', endLocation: '456 Oak Ave', status: 'Delivered' },
];
