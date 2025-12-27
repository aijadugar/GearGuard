import { useState } from 'react';
import { useData } from '@/context/DataContext';
import { MaintenanceRequest, MaintenanceStage, EquipmentCategory, RequestType } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { StatusBadge, CategoryBadge } from '@/components/ui/status-badge';
import { MaintenanceRequestForm } from '@/components/forms/MaintenanceRequestForm';
import { format } from 'date-fns';
import { Search, Filter, Plus, Eye, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function RequestsListView() {
  const { requests, equipment, teams, users } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<MaintenanceStage | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<EquipmentCategory | 'all'>('all');
  const [teamFilter, setTeamFilter] = useState<string>('all');
  const [technicianFilter, setTechnicianFilter] = useState<string>('all');
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null);
  const [showNewDialog, setShowNewDialog] = useState(false);

  const technicians = users.filter(u => u.role === 'Technician');

  const filteredRequests = requests.filter(request => {
    const matchesSearch = 
      request.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.equipment.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStage = stageFilter === 'all' || request.stage === stageFilter;
    const matchesCategory = categoryFilter === 'all' || request.equipmentCategory === categoryFilter;
    const matchesTeam = teamFilter === 'all' || request.maintenanceTeam?.id === teamFilter;
    const matchesTechnician = technicianFilter === 'all' || request.technician?.id === technicianFilter;

    return matchesSearch && matchesStage && matchesCategory && matchesTeam && matchesTechnician;
  });

  return (
    <>
      <div className="card-industrial">
        {/* Filters */}
        <div className="border-b border-border p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search requests..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={stageFilter} onValueChange={(v) => setStageFilter(v as MaintenanceStage | 'all')}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Repaired">Repaired</SelectItem>
                <SelectItem value="Scrap">Scrap</SelectItem>
              </SelectContent>
            </Select>

            <Select value={categoryFilter} onValueChange={(v) => setCategoryFilter(v as EquipmentCategory | 'all')}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Machine">Machine</SelectItem>
                <SelectItem value="IT">IT</SelectItem>
                <SelectItem value="Vehicle">Vehicle</SelectItem>
              </SelectContent>
            </Select>

            <Select value={teamFilter} onValueChange={setTeamFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Team" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Teams</SelectItem>
                {teams.map((team) => (
                  <SelectItem key={team.id} value={team.id}>{team.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={technicianFilter} onValueChange={setTechnicianFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Technician" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Technicians</SelectItem>
                {technicians.map((tech) => (
                  <SelectItem key={tech.id} value={tech.id}>{tech.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button onClick={() => setShowNewDialog(true)} className="ml-auto">
              <Plus className="h-4 w-4 mr-2" />
              New Request
            </Button>
          </div>
        </div>

        {/* Table */}
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead>Subject</TableHead>
              <TableHead>Equipment</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Technician</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="w-[80px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRequests.map((request) => (
              <TableRow 
                key={request.id} 
                className={cn(
                  'border-border cursor-pointer',
                  request.isOverdue && 'bg-destructive/5'
                )}
                onClick={() => setSelectedRequest(request)}
              >
                <TableCell>
                  <div className="flex items-center gap-2">
                    {request.isOverdue && (
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                    )}
                    <span className="font-medium">{request.subject}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{request.equipment.name}</TableCell>
                <TableCell><CategoryBadge category={request.equipmentCategory} /></TableCell>
                <TableCell>
                  <span className={cn(
                    'rounded-full px-2 py-0.5 text-xs font-medium',
                    request.requestType === 'Preventive' 
                      ? 'bg-primary/20 text-primary' 
                      : 'bg-destructive/20 text-destructive'
                  )}>
                    {request.requestType}
                  </span>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {request.technician?.name || '-'}
                </TableCell>
                <TableCell><StatusBadge status={request.stage} /></TableCell>
                <TableCell className="text-muted-foreground font-mono text-sm">
                  {format(new Date(request.createdAt), 'MMM d')}
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon">
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {filteredRequests.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
            <Filter className="h-12 w-12 mb-4 opacity-50" />
            <p>No requests match your filters</p>
          </div>
        )}
      </div>

      {/* View/Edit Request Dialog */}
      <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Maintenance Request</DialogTitle>
          </DialogHeader>
          {selectedRequest && (
            <MaintenanceRequestForm 
              request={selectedRequest} 
              onClose={() => setSelectedRequest(null)} 
            />
          )}
        </DialogContent>
      </Dialog>

      {/* New Request Dialog */}
      <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>New Maintenance Request</DialogTitle>
          </DialogHeader>
          <MaintenanceRequestForm onClose={() => setShowNewDialog(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
