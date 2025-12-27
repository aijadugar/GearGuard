// Equipment Categories
export type EquipmentCategory = 'Machine' | 'IT' | 'Vehicle';

// Departments
export type Department = 'Production' | 'Office' | 'IT';

// Request Types
export type RequestType = 'Corrective' | 'Preventive';

// Maintenance Stages
export type MaintenanceStage = 'New' | 'In Progress' | 'Repaired' | 'Scrap';

// User/Technician
export interface User {
  id: string;
  name: string;
  avatar?: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Technician' | 'User';
}

// Maintenance Team
export interface MaintenanceTeam {
  id: string;
  name: string;
  members: User[];
}

// Equipment
export interface Equipment {
  id: string;
  name: string;
  serialNumber: string;
  category: EquipmentCategory;
  department: Department;
  location: string;
  assignedEmployee?: User;
  maintenanceTeam?: MaintenanceTeam;
  purchaseDate: string;
  warrantyEndDate: string;
  description: string;
  isScrapped: boolean;
  createdAt: string;
  updatedAt: string;
}

// Maintenance Request
export interface MaintenanceRequest {
  id: string;
  subject: string;
  equipment: Equipment;
  equipmentCategory: EquipmentCategory; // Auto-filled
  maintenanceTeam?: MaintenanceTeam; // Auto-filled
  technician?: User;
  requestType: RequestType;
  scheduledDate?: string;
  duration?: number; // Hours spent
  description: string;
  stage: MaintenanceStage;
  isOverdue: boolean;
  createdAt: string;
  updatedAt: string;
}

// Dashboard Stats
export interface DashboardStats {
  newRequests: number;
  inProgress: number;
  repaired: number;
  scrapped: number;
  totalEquipment: number;
  overdueRequests: number;
}
