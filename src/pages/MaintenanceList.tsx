import { AppLayout } from '@/components/layout/AppLayout';
import { RequestsListView } from '@/components/list/RequestsListView';

export default function MaintenanceList() {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Maintenance Requests</h1>
          <p className="mt-1 text-muted-foreground">
            View and filter all maintenance requests
          </p>
        </div>

        {/* List View */}
        <RequestsListView />
      </div>
    </AppLayout>
  );
}
