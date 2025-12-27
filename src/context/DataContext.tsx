import React, { createContext, useContext, useState, useCallback } from 'react';
import { Equipment, MaintenanceRequest, MaintenanceTeam, User, MaintenanceStage } from '@/types';
import { mockEquipment, mockRequests, mockTeams, mockUsers } from '@/data/mockData';

interface DataContextType {
  equipment: Equipment[];
  requests: MaintenanceRequest[];
  teams: MaintenanceTeam[];
  users: User[];
  
  // Equipment actions
  addEquipment: (equipment: Omit<Equipment, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateEquipment: (id: string, updates: Partial<Equipment>) => void;
  scrapEquipment: (id: string) => void;
  
  // Request actions
  addRequest: (request: Omit<MaintenanceRequest, 'id' | 'createdAt' | 'updatedAt' | 'isOverdue'>) => void;
  updateRequest: (id: string, updates: Partial<MaintenanceRequest>) => void;
  updateRequestStage: (id: string, stage: MaintenanceStage) => void;
  
  // Stats
  getRequestCountByEquipment: (equipmentId: string) => number;
  getRequestsByEquipment: (equipmentId: string) => MaintenanceRequest[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [equipment, setEquipment] = useState<Equipment[]>(mockEquipment);
  const [requests, setRequests] = useState<MaintenanceRequest[]>(mockRequests);
  const [teams] = useState<MaintenanceTeam[]>(mockTeams);
  const [users] = useState<User[]>(mockUsers);

  const addEquipment = useCallback((newEquipment: Omit<Equipment, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    setEquipment(prev => [...prev, {
      ...newEquipment,
      id: `e${Date.now()}`,
      createdAt: now,
      updatedAt: now,
    }]);
  }, []);

  const updateEquipment = useCallback((id: string, updates: Partial<Equipment>) => {
    setEquipment(prev => prev.map(e => 
      e.id === id ? { ...e, ...updates, updatedAt: new Date().toISOString() } : e
    ));
  }, []);

  const scrapEquipment = useCallback((id: string) => {
    setEquipment(prev => prev.map(e => 
      e.id === id ? { ...e, isScrapped: true, updatedAt: new Date().toISOString() } : e
    ));
  }, []);

  const addRequest = useCallback((newRequest: Omit<MaintenanceRequest, 'id' | 'createdAt' | 'updatedAt' | 'isOverdue'>) => {
    const now = new Date().toISOString();
    setRequests(prev => [...prev, {
      ...newRequest,
      id: `r${Date.now()}`,
      isOverdue: false,
      createdAt: now,
      updatedAt: now,
    }]);
  }, []);

  const updateRequest = useCallback((id: string, updates: Partial<MaintenanceRequest>) => {
    setRequests(prev => prev.map(r => 
      r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r
    ));
  }, []);

  const updateRequestStage = useCallback((id: string, stage: MaintenanceStage) => {
    setRequests(prev => prev.map(r => {
      if (r.id !== id) return r;
      
      const updated = { ...r, stage, updatedAt: new Date().toISOString() };
      
      // If moving to Scrap, also scrap the equipment
      if (stage === 'Scrap') {
        setEquipment(equip => equip.map(e => 
          e.id === r.equipment.id ? { ...e, isScrapped: true, updatedAt: new Date().toISOString() } : e
        ));
      }
      
      return updated;
    }));
  }, []);

  const getRequestCountByEquipment = useCallback((equipmentId: string) => {
    return requests.filter(
      r => r.equipment.id === equipmentId && r.stage !== 'Repaired' && r.stage !== 'Scrap'
    ).length;
  }, [requests]);

  const getRequestsByEquipment = useCallback((equipmentId: string) => {
    return requests.filter(r => r.equipment.id === equipmentId);
  }, [requests]);

  return (
    <DataContext.Provider value={{
      equipment,
      requests,
      teams,
      users,
      addEquipment,
      updateEquipment,
      scrapEquipment,
      addRequest,
      updateRequest,
      updateRequestStage,
      getRequestCountByEquipment,
      getRequestsByEquipment,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
