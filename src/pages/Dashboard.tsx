import { useData } from '@/context/DataContext';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { KanbanBoard } from '@/components/kanban/KanbanBoard';
import { AppLayout } from '@/components/layout/AppLayout';
import { AlertCircle, Clock, CheckCircle2, Trash2, Cog, AlertTriangle, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { MaintenanceRequestForm } from '@/components/forms/MaintenanceRequestForm';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { requests, equipment } = useData();
  const [showNewDialog, setShowNewDialog] = useState(false);
  
  const stats = {
    newRequests: requests.filter(r => r.stage === 'New').length,
    inProgress: requests.filter(r => r.stage === 'In Progress').length,
    repaired: requests.filter(r => r.stage === 'Repaired').length,
    scrapped: requests.filter(r => r.stage === 'Scrap').length,
    totalEquipment: equipment.filter(e => !e.isScrapped).length,
    overdueRequests: requests.filter(r => r.isOverdue).length,
  };

  return (
    <AppLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="mt-1 text-muted-foreground">
              Monitor maintenance requests and equipment status
            </p>
          </div>
          <Button onClick={() => setShowNewDialog(true)} className="glow-primary">
            <Plus className="h-4 w-4 mr-2" />
            New Request
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <StatsCard
            title="New Requests"
            value={stats.newRequests}
            icon={AlertCircle}
            variant="new"
          />
          <StatsCard
            title="In Progress"
            value={stats.inProgress}
            icon={Clock}
            variant="progress"
          />
          <StatsCard
            title="Repaired"
            value={stats.repaired}
            icon={CheckCircle2}
            variant="repaired"
          />
          <StatsCard
            title="Scrapped"
            value={stats.scrapped}
            icon={Trash2}
            variant="scrap"
          />
          <StatsCard
            title="Active Equipment"
            value={stats.totalEquipment}
            icon={Cog}
            variant="default"
          />
        </div>

        {/* Overdue Alert */}
        {stats.overdueRequests > 0 && (
          <div className="flex items-center gap-4 rounded-lg border border-destructive/30 bg-destructive/10 p-4 animate-slide-up">
            <AlertTriangle className="h-6 w-6 text-destructive" />
            <div>
              <p className="font-semibold text-destructive">
                {stats.overdueRequests} overdue request{stats.overdueRequests > 1 ? 's' : ''}
              </p>
              <p className="text-sm text-muted-foreground">
                These requests require immediate attention
              </p>
            </div>
            <Link to="/maintenance/list" className="ml-auto">
              <Button variant="outline" size="sm" className="border-destructive/30 text-destructive hover:bg-destructive/10">
                View All
              </Button>
            </Link>
          </div>
        )}

        {/* Quick Actions */}
        <div className="flex items-center gap-4">
          <Link to="/maintenance/kanban">
            <Button variant="secondary">Kanban Board</Button>
          </Link>
          <Link to="/maintenance/calendar">
            <Button variant="secondary">Calendar View</Button>
          </Link>
          <Link to="/equipment">
            <Button variant="secondary">Manage Equipment</Button>
          </Link>
        </div>

        {/* Mini Kanban Preview */}
        <div className="animate-slide-up">
          <h2 className="text-xl font-semibold mb-4">Request Overview</h2>
          <KanbanBoard />
        </div>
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
