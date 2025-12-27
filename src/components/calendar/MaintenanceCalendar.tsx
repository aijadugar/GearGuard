import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek } from 'date-fns';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useData } from '@/context/DataContext';
import { MaintenanceRequest } from '@/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { MaintenanceRequestForm } from '@/components/forms/MaintenanceRequestForm';
import { CategoryBadge } from '@/components/ui/status-badge';
import { cn } from '@/lib/utils';

export function MaintenanceCalendar() {
  const { requests } = useData();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showNewRequestDialog, setShowNewRequestDialog] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null);

  // Filter only preventive maintenance requests
  const preventiveRequests = requests.filter(r => r.requestType === 'Preventive' && r.scheduledDate);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getRequestsForDay = (date: Date) => {
    return preventiveRequests.filter(r => 
      r.scheduledDate && isSameDay(new Date(r.scheduledDate), date)
    );
  };

  const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setShowNewRequestDialog(true);
  };

  return (
    <>
      <div className="card-industrial">
        {/* Calendar Header */}
        <div className="flex items-center justify-between border-b border-border p-4">
          <h2 className="text-lg font-semibold">{format(currentDate, 'MMMM yyyy')}</h2>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={handlePrevMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleNextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 border-b border-border">
          {weekDays.map((day) => (
            <div key={day} className="py-3 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7">
          {days.map((day, idx) => {
            const dayRequests = getRequestsForDay(day);
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isToday = isSameDay(day, new Date());

            return (
              <div
                key={idx}
                onClick={() => handleDateClick(day)}
                className={cn(
                  'min-h-[120px] border-b border-r border-border p-2 cursor-pointer transition-colors hover:bg-muted/30',
                  !isCurrentMonth && 'bg-muted/20 text-muted-foreground',
                  idx % 7 === 0 && 'border-l-0',
                  idx < 7 && 'border-t-0'
                )}
              >
                <div className={cn(
                  'flex h-7 w-7 items-center justify-center rounded-full text-sm font-medium',
                  isToday && 'bg-primary text-primary-foreground'
                )}>
                  {format(day, 'd')}
                </div>
                
                <div className="mt-1 space-y-1">
                  {dayRequests.slice(0, 3).map((request) => (
                    <div
                      key={request.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedRequest(request);
                      }}
                      className={cn(
                        'rounded px-1.5 py-0.5 text-xs truncate cursor-pointer',
                        'bg-primary/20 text-primary hover:bg-primary/30'
                      )}
                    >
                      {request.subject}
                    </div>
                  ))}
                  {dayRequests.length > 3 && (
                    <div className="text-xs text-muted-foreground px-1.5">
                      +{dayRequests.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* New Request Dialog */}
      <Dialog open={showNewRequestDialog} onOpenChange={setShowNewRequestDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              Schedule Preventive Maintenance
              {selectedDate && (
                <span className="ml-2 text-muted-foreground font-normal">
                  - {format(selectedDate, 'MMMM d, yyyy')}
                </span>
              )}
            </DialogTitle>
          </DialogHeader>
          <MaintenanceRequestForm 
            onClose={() => setShowNewRequestDialog(false)}
            defaultRequestType="Preventive"
            defaultDate={selectedDate || undefined}
          />
        </DialogContent>
      </Dialog>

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
    </>
  );
}
