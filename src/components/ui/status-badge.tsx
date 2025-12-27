import { cn } from '@/lib/utils';
import { MaintenanceStage, EquipmentCategory } from '@/types';
import { AlertCircle, Clock, CheckCircle2, Trash2, Cpu, Monitor, Car } from 'lucide-react';

interface StatusBadgeProps {
  status: MaintenanceStage;
  className?: string;
}

const statusConfig: Record<MaintenanceStage, { icon: React.ElementType; className: string; label: string }> = {
  'New': { icon: AlertCircle, className: 'status-badge-new', label: 'New' },
  'In Progress': { icon: Clock, className: 'status-badge-progress', label: 'In Progress' },
  'Repaired': { icon: CheckCircle2, className: 'status-badge-repaired', label: 'Repaired' },
  'Scrap': { icon: Trash2, className: 'status-badge-scrap', label: 'Scrap' },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;
  
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
      config.className,
      className
    )}>
      <Icon className="h-3 w-3" />
      {config.label}
    </span>
  );
}

interface CategoryBadgeProps {
  category: EquipmentCategory;
  className?: string;
}

const categoryConfig: Record<EquipmentCategory, { icon: React.ElementType; className: string }> = {
  'Machine': { icon: Cpu, className: 'bg-category-machine/20 text-category-machine border border-category-machine/30' },
  'IT': { icon: Monitor, className: 'bg-category-it/20 text-category-it border border-category-it/30' },
  'Vehicle': { icon: Car, className: 'bg-category-vehicle/20 text-category-vehicle border border-category-vehicle/30' },
};

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;
  
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
      config.className,
      className
    )}>
      <Icon className="h-3 w-3" />
      {category}
    </span>
  );
}
