import { AppLayout } from '@/components/layout/AppLayout';
import { KanbanBoard } from '@/components/kanban/KanbanBoard';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { MaintenanceRequestForm } from '@/components/forms/MaintenanceRequestForm';
import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function MaintenanceKanban() {
  const [showNewDialog, setShowNewDialog] = useState(false);

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Kanban Board</h1>
            <p className="mt-1 text-muted-foreground">
              Drag and drop requests to update their status
            </p>
          </div>
          <Button onClick={() => setShowNewDialog(true)} className="glow-primary">
            <Plus className="h-4 w-4 mr-2" />
            New Request
          </Button>
        </div>

        {/* Kanban Board */}
        <KanbanBoard />
      </div>

      {/* New Request Dialog */}
      <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>New Maintenance Request</DialogTitle>
          </DialogHeader>
          <MaintenanceRequestForm onClose={() => setShowNewDialog(false)} />
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
