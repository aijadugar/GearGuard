import { useState } from 'react';
import { useData } from '@/context/DataContext';
import { Equipment as EquipmentType, EquipmentCategory, Department } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CategoryBadge } from '@/components/ui/status-badge';
import { toast } from 'sonner';

interface EquipmentFormProps {
  equipment?: EquipmentType;
  onClose: () => void;
}

export function EquipmentForm({ equipment, onClose }: EquipmentFormProps) {
  const { teams, users, addEquipment, updateEquipment } = useData();
  
  const [formData, setFormData] = useState({
    name: equipment?.name || '',
    serialNumber: equipment?.serialNumber || '',
    category: equipment?.category || 'Machine' as EquipmentCategory,
    department: equipment?.department || 'Production' as Department,
    location: equipment?.location || '',
    assignedEmployeeId: equipment?.assignedEmployee?.id || '',
    maintenanceTeamId: equipment?.maintenanceTeam?.id || '',
    purchaseDate: equipment?.purchaseDate || '',
    warrantyEndDate: equipment?.warrantyEndDate || '',
    description: equipment?.description || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const equipmentData = {
      name: formData.name,
      serialNumber: formData.serialNumber,
      category: formData.category,
      department: formData.department,
      location: formData.location,
      assignedEmployee: users.find(u => u.id === formData.assignedEmployeeId),
      maintenanceTeam: teams.find(t => t.id === formData.maintenanceTeamId),
      purchaseDate: formData.purchaseDate,
      warrantyEndDate: formData.warrantyEndDate,
      description: formData.description,
      isScrapped: equipment?.isScrapped || false,
    };

    if (equipment) {
      updateEquipment(equipment.id, equipmentData);
      toast.success('Equipment updated successfully');
    } else {
      addEquipment(equipmentData);
      toast.success('Equipment added successfully');
    }
    
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        {/* Left Column - Basic Info */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Basic Information</h3>
          
          <div className="space-y-2">
            <Label>Equipment Name *</Label>
            <Input
              placeholder="e.g., CNC Milling Machine"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Serial Number *</Label>
            <Input
              placeholder="e.g., CNC-2024-001"
              value={formData.serialNumber}
              onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
              className="font-mono"
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <Select 
              value={formData.category} 
              onValueChange={(value: EquipmentCategory) => setFormData({ ...formData, category: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Machine">Machine</SelectItem>
                <SelectItem value="IT">IT</SelectItem>
                <SelectItem value="Vehicle">Vehicle</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Department</Label>
            <Select 
              value={formData.department} 
              onValueChange={(value: Department) => setFormData({ ...formData, department: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Production">Production</SelectItem>
                <SelectItem value="Office">Office</SelectItem>
                <SelectItem value="IT">IT</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Location</Label>
            <Input
              placeholder="e.g., Building A, Floor 1"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label>Assigned Employee</Label>
            <Select 
              value={formData.assignedEmployeeId} 
              onValueChange={(value) => setFormData({ ...formData, assignedEmployeeId: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select employee" />
              </SelectTrigger>
              <SelectContent>
                {users.map((u) => (
                  <SelectItem key={u.id} value={u.id}>
                    {u.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Right Column - Lifecycle Info */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Lifecycle Information</h3>
          
          <div className="space-y-2">
            <Label>Maintenance Team</Label>
            <Select 
              value={formData.maintenanceTeamId} 
              onValueChange={(value) => setFormData({ ...formData, maintenanceTeamId: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Assign team" />
              </SelectTrigger>
              <SelectContent>
                {teams.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Purchase Date</Label>
            <Input
              type="date"
              value={formData.purchaseDate}
              onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label>Warranty End Date</Label>
            <Input
              type="date"
              value={formData.warrantyEndDate}
              onChange={(e) => setFormData({ ...formData, warrantyEndDate: e.target.value })}
            />
          </div>

          {equipment && (
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                {equipment.isScrapped ? (
                  <span className="rounded-full bg-destructive/20 px-2.5 py-0.5 text-xs font-medium text-destructive">
                    Scrapped
                  </span>
                ) : (
                  <span className="rounded-full bg-status-repaired/20 px-2.5 py-0.5 text-xs font-medium text-status-repaired">
                    Active
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Description - Full Width */}
      <div className="space-y-2">
        <Label>Description / Notes</Label>
        <Textarea
          placeholder="Detailed description of the equipment, maintenance requirements, special instructions..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={4}
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 border-t border-border pt-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">
          {equipment ? 'Update Equipment' : 'Add Equipment'}
        </Button>
      </div>
    </form>
  );
}
