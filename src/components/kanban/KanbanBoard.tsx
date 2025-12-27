import { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { MaintenanceRequest, MaintenanceStage } from '@/types';
import { useData } from '@/context/DataContext';
import { StatusBadge, CategoryBadge } from '@/components/ui/status-badge';
import { format } from 'date-fns';
import { Calendar, Clock, User, AlertTriangle, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { MaintenanceRequestForm } from '@/components/forms/MaintenanceRequestForm';

const stages: MaintenanceStage[] = ['New', 'In Progress', 'Repaired', 'Scrap'];

const stageStyles: Record<MaintenanceStage, { bg: string; border: string; header: string }> = {
  'New': { 
    bg: 'bg-status-new-bg/30', 
    border: 'border-status-new/20',
    header: 'text-status-new'
  },
  'In Progress': { 
    bg: 'bg-status-progress-bg/30', 
    border: 'border-status-progress/20',
    header: 'text-status-progress'
  },
  'Repaired': { 
    bg: 'bg-status-repaired-bg/30', 
    border: 'border-status-repaired/20',
    header: 'text-status-repaired'
  },
  'Scrap': { 
    bg: 'bg-status-scrap-bg/30', 
    border: 'border-status-scrap/20',
    header: 'text-status-scrap'
  },
};

export function KanbanBoard() {
  const { requests, updateRequestStage } = useData();
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    
    const requestId = result.draggableId;
    const newStage = result.destination.droppableId as MaintenanceStage;
    
    updateRequestStage(requestId, newStage);
  };

  const getRequestsByStage = (stage: MaintenanceStage) => {
    return requests.filter(r => r.stage === stage);
  };

  return (
    <>
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-4 gap-4">
          {stages.map((stage) => (
            <div key={stage} className={cn('kanban-column', stageStyles[stage].bg, stageStyles[stage].border)}>
              <div className="mb-4 flex items-center justify-between">
                <h3 className={cn('font-semibold', stageStyles[stage].header)}>{stage}</h3>
                <span className="rounded-full bg-card px-2.5 py-0.5 text-sm font-mono font-medium text-muted-foreground">
                  {getRequestsByStage(stage).length}
                </span>
              </div>
              
              <Droppable droppableId={stage}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={cn(
                      'min-h-[400px] space-y-3 transition-colors',
                      snapshot.isDraggingOver && 'bg-primary/5 rounded-lg'
                    )}
                  >
                    {getRequestsByStage(stage).map((request, index) => (
                      <Draggable key={request.id} draggableId={request.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            onClick={() => setSelectedRequest(request)}
                            className={cn(
                              'card-industrial cursor-pointer p-4 transition-all animate-fade-in',
                              snapshot.isDragging && 'rotate-2 scale-105 shadow-lg',
                              request.isOverdue && 'ring-2 ring-destructive/50'
                            )}
                          >
                            {request.isOverdue && (
                              <div className="mb-2 flex items-center gap-1.5 text-xs text-destructive">
                                <AlertTriangle className="h-3 w-3" />
                                Overdue
                              </div>
                            )}
                            
                            <h4 className="font-medium text-foreground line-clamp-2">{request.subject}</h4>
                            
                            <div className="mt-3 flex items-center gap-2">
                              <CategoryBadge category={request.equipmentCategory} />
                            </div>
                            
                            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                              <Wrench className="h-3 w-3" />
                              <span className="truncate">{request.equipment.name}</span>
                            </div>
                            
                            {request.technician && (
                              <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                                <User className="h-3 w-3" />
                                <span>{request.technician.name}</span>
                              </div>
                            )}
                            
                            {request.scheduledDate && (
                              <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                <span>{format(new Date(request.scheduledDate), 'MMM d, yyyy')}</span>
                              </div>
                            )}
                            
                            {request.duration && (
                              <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                <span>{request.duration}h spent</span>
                              </div>
                            )}
                            
                            <div className="mt-3 flex items-center justify-between">
                              <span className={cn(
                                'rounded-full px-2 py-0.5 text-xs font-medium',
                                request.requestType === 'Preventive' 
                                  ? 'bg-primary/20 text-primary' 
                                  : 'bg-destructive/20 text-destructive'
                              )}>
                                {request.requestType}
                              </span>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>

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
    </>
  );
}
