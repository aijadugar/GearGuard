import { useState } from 'react';
import { useData } from '@/context/DataContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CategoryBadge } from '@/components/ui/status-badge';
import { EquipmentForm } from '@/components/forms/EquipmentForm';
import { Equipment as EquipmentType } from '@/types';
import { Search, Plus, Wrench, Eye, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { MaintenanceRequestForm } from '@/components/forms/MaintenanceRequestForm';

export default function Equipment() {
  const { equipment, requests, getRequestCountByEquipment, getRequestsByEquipment } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentType | null>(null);
  const [showNewDialog, setShowNewDialog] = useState(false);
  const [showRequestsSheet, setShowRequestsSheet] = useState(false);
  const [equipmentForRequests, setEquipmentForRequests] = useState<EquipmentType | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);

  const filteredEquipment = equipment.filter(e => 
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.serialNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleMaintenanceClick = (e: React.MouseEvent, equip: EquipmentType) => {
    e.stopPropagation();
    setEquipmentForRequests(equip);
    setShowRequestsSheet(true);
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Equipment</h1>
            <p className="mt-1 text-muted-foreground">
              Manage your equipment assets and maintenance history
            </p>
          </div>
          <Button onClick={() => setShowNewDialog(true)} className="glow-primary">
            <Plus className="h-4 w-4 mr-2" />
            Add Equipment
          </Button>
        </div>

        {/* Search */}
        <div className="card-industrial">
          <div className="border-b border-border p-4">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search equipment..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Table */}
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>Serial Number</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Team</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Maintenance</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEquipment.map((equip) => {
                const openRequests = getRequestCountByEquipment(equip.id);
                
                return (
                  <TableRow 
                    key={equip.id} 
                    className={cn(
                      'border-border cursor-pointer',
                      equip.isScrapped && 'opacity-60'
                    )}
                    onClick={() => setSelectedEquipment(equip)}
                  >
                    <TableCell className="font-medium">{equip.name}</TableCell>
                    <TableCell className="font-mono text-sm text-muted-foreground">
                      {equip.serialNumber}
                    </TableCell>
                    <TableCell><CategoryBadge category={equip.category} /></TableCell>
                    <TableCell className="text-muted-foreground">{equip.department}</TableCell>
                    <TableCell className="text-muted-foreground">{equip.location}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {equip.maintenanceTeam?.name || '-'}
                    </TableCell>
                    <TableCell>
                      {equip.isScrapped ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/20 px-2.5 py-1 text-xs font-medium text-destructive border border-destructive/30">
                          <Trash2 className="h-3 w-3" />
                          Scrapped
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-status-repaired/20 px-2.5 py-1 text-xs font-medium text-status-repaired border border-status-repaired/30">
                          Active
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={(e) => handleMaintenanceClick(e, equip)}
                        disabled={equip.isScrapped}
                        className="relative"
                      >
                        <Wrench className="h-4 w-4 mr-2" />
                        Maintenance
                        {openRequests > 0 && (
                          <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-status-new text-white text-xs">
                            {openRequests}
                          </Badge>
                        )}
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {filteredEquipment.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Search className="h-12 w-12 mb-4 opacity-50" />
              <p>No equipment found</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Equipment Dialog */}
      <Dialog open={!!selectedEquipment} onOpenChange={() => setSelectedEquipment(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Equipment Details</DialogTitle>
          </DialogHeader>
          {selectedEquipment && (
            <EquipmentForm 
              equipment={selectedEquipment} 
              onClose={() => setSelectedEquipment(null)} 
            />
          )}
        </DialogContent>
      </Dialog>

      {/* New Equipment Dialog */}
      <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Add New Equipment</DialogTitle>
          </DialogHeader>
          <EquipmentForm onClose={() => setShowNewDialog(false)} />
        </DialogContent>
      </Dialog>

      {/* Maintenance Requests Sheet */}
      <Sheet open={showRequestsSheet} onOpenChange={setShowRequestsSheet}>
        <SheetContent className="w-[500px] sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>
              Maintenance Requests
              {equipmentForRequests && (
                <span className="block text-sm font-normal text-muted-foreground mt-1">
                  {equipmentForRequests.name}
                </span>
              )}
            </SheetTitle>
          </SheetHeader>
          
          <div className="mt-6 space-y-4">
            {equipmentForRequests && getRequestsByEquipment(equipmentForRequests.id).map((request) => (
              <div 
                key={request.id}
                onClick={() => setSelectedRequest(request)}
                className="card-industrial p-4 cursor-pointer hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-medium">{request.subject}</h4>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {request.description}
                    </p>
                  </div>
                  <Badge variant={request.stage === 'New' ? 'destructive' : 'secondary'}>
                    {request.stage}
                  </Badge>
                </div>
                <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{request.requestType}</span>
                  <span>{format(new Date(request.createdAt), 'MMM d, yyyy')}</span>
                </div>
              </div>
            ))}
            
            {equipmentForRequests && getRequestsByEquipment(equipmentForRequests.id).length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Wrench className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No maintenance requests</p>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* View Request Dialog */}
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
    </AppLayout>
  );
}
