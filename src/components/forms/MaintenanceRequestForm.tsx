import { useState } from 'react';
import { useData } from '@/context/DataContext';
import { MaintenanceRequest, MaintenanceStage, RequestType, User, Equipment as EquipmentType } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { StatusBadge, CategoryBadge } from '@/components/ui/status-badge';
import { format } from 'date-fns';
import { toast } from 'sonner';

interface MaintenanceRequestFormProps {
  request?: MaintenanceRequest;
  onClose: () => void;
  defaultRequestType?: RequestType;
  defaultDate?: Date;
}

export function MaintenanceRequestForm({ request, onClose, defaultRequestType, defaultDate }: MaintenanceRequestFormProps) {
  const { equipment, teams, users, addRequest, updateRequest } = useData();
  
  const [formData, setFormData] = useState({
    subject: request?.subject || '',
    equipmentId: request?.equipment.id || '',
    technicianId: request?.technician?.id || '',
    requestType: request?.requestType || defaultRequestType || 'Corrective' as RequestType,
    scheduledDate: request?.scheduledDate || (defaultDate ? format(defaultDate, 'yyyy-MM-dd') : ''),
    duration: request?.duration?.toString() || '',
    description: request?.description || '',
    stage: request?.stage || 'New' as MaintenanceStage,
  });

  // Auto-fill logic
  const selectedEquipment = equipment.find(e => e.id === formData.equipmentId);
  const autoFilledCategory = selectedEquipment?.category;
  const autoFilledTeam = selectedEquipment?.maintenanceTeam;

  // Filter only active equipment
  const activeEquipment = equipment.filter(e => !e.isScrapped);

  // Filter technicians
  const technicians = users.filter(u => u.role === 'Technician');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedEquipment) {
      toast.error('Please select equipment');
      return;
    }

    if (selectedEquipment.isScrapped) {
      toast.error('Cannot create maintenance request for scrapped equipment');
      return;
    }

    const requestData = {
      subject: formData.subject,
      equipment: selectedEquipment,
      equipmentCategory: selectedEquipment.category,
      maintenanceTeam: selectedEquipment.maintenanceTeam,
      technician: technicians.find(t => t.id === formData.technicianId),
      requestType: formData.requestType,
      scheduledDate: formData.scheduledDate || undefined,
      duration: formData.duration ? parseFloat(formData.duration) : undefined,
      description: formData.description,
      stage: formData.stage,
    };

    if (request) {
      updateRequest(request.id, requestData);
      toast.success('Request updated successfully');
    } else {
      addRequest(requestData);
      toast.success('Request created successfully');
    }
    
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header with Status */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex-1">
          <Input
            placeholder="Request Subject"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="text-lg font-semibold border-0 bg-transparent p-0 focus-visible:ring-0"
            required
          />
        </div>
        {request && <StatusBadge status={request.stage} />}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Equipment *</Label>
            <Select 
              value={formData.equipmentId} 
              onValueChange={(value) => setFormData({ ...formData, equipmentId: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select equipment" />
              </SelectTrigger>
              <SelectContent>
                {activeEquipment.map((e) => (
                  <SelectItem key={e.id} value={e.id}>
                    {e.name} ({e.serialNumber})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Auto-filled fields */}
          {selectedEquipment && (
            <>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Equipment Category (Auto-filled)</Label>
                <div className="flex items-center gap-2 rounded-md border border-border bg-muted/50 px-3 py-2">
                  <CategoryBadge category={autoFilledCategory!} />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-muted-foreground">Maintenance Team (Auto-filled)</Label>
                <div className="rounded-md border border-border bg-muted/50 px-3 py-2 text-sm">
                  {autoFilledTeam?.name || 'No team assigned'}
                </div>
              </div>
            </>
          )}

          <div className="space-y-2">
            <Label>Technician</Label>
            <Select 
              value={formData.technicianId} 
              onValueChange={(value) => setFormData({ ...formData, technicianId: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Assign technician" />
              </SelectTrigger>
              <SelectContent>
                {technicians.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Request Type</Label>
            <Select 
              value={formData.requestType} 
              onValueChange={(value: RequestType) => setFormData({ ...formData, requestType: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Corrective">Corrective</SelectItem>
                <SelectItem value="Preventive">Preventive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Scheduled Date</Label>
            <Input
              type="date"
              value={formData.scheduledDate}
              onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label>Duration (Hours)</Label>
            <Input
              type="number"
              step="0.5"
              placeholder="Hours spent"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
            />
          </div>

          {request && (
            <div className="space-y-2">
              <Label>Stage</Label>
              <Select 
                value={formData.stage} 
                onValueChange={(value: MaintenanceStage) => setFormData({ ...formData, stage: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="New">New</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Repaired">Repaired</SelectItem>
                  <SelectItem value="Scrap">Scrap</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label>Description / Notes</Label>
        <Textarea
          placeholder="Describe the issue or maintenance work..."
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
          {request ? 'Update Request' : 'Create Request'}
        </Button>
      </div>
    </form>
  );
}
