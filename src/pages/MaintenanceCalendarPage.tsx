import { AppLayout } from '@/components/layout/AppLayout';
import { MaintenanceCalendar } from '@/components/calendar/MaintenanceCalendar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { MaintenanceRequestForm } from '@/components/forms/MaintenanceRequestForm';
import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function MaintenanceCalendarPage() {
  const [showNewDialog, setShowNewDialog] = useState(false);

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Maintenance Calendar</h1>
            <p className="mt-1 text-muted-foreground">
              View and schedule preventive maintenance tasks
            </p>
          </div>
          <Button onClick={() => setShowNewDialog(true)} className="glow-primary">
            <Plus className="h-4 w-4 mr-2" />
            Schedule Maintenance
          </Button>
        </div>

        {/* Calendar */}
        <MaintenanceCalendar />
      </div>

      {/* New Request Dialog */}
      <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Schedule Preventive Maintenance</DialogTitle>
          </DialogHeader>
          <MaintenanceRequestForm 
            onClose={() => setShowNewDialog(false)} 
            defaultRequestType="Preventive"
          />
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
