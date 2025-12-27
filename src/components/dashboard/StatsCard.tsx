import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  variant: 'new' | 'progress' | 'repaired' | 'scrap' | 'default';
  onClick?: () => void;
}

const variantStyles = {
  new: 'border-status-new/30 hover:border-status-new/50 hover:shadow-[0_4px_20px_-2px_hsla(0,84%,50%,0.3)]',
  progress: 'border-status-progress/30 hover:border-status-progress/50 hover:shadow-[0_4px_20px_-2px_hsla(217,91%,60%,0.3)]',
  repaired: 'border-status-repaired/30 hover:border-status-repaired/50 hover:shadow-[0_4px_20px_-2px_hsla(142,71%,45%,0.3)]',
  scrap: 'border-status-scrap/30 hover:border-status-scrap/50',
  default: 'border-border hover:border-primary/50',
};

const iconVariantStyles = {
  new: 'bg-status-new/20 text-status-new',
  progress: 'bg-status-progress/20 text-status-progress',
  repaired: 'bg-status-repaired/20 text-status-repaired',
  scrap: 'bg-status-scrap/20 text-status-scrap',
  default: 'bg-primary/20 text-primary',
};

const valueVariantStyles = {
  new: 'text-status-new',
  progress: 'text-status-progress',
  repaired: 'text-status-repaired',
  scrap: 'text-status-scrap',
  default: 'text-foreground',
};

export function StatsCard({ title, value, icon: Icon, variant, onClick }: StatsCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'card-industrial flex flex-col items-start gap-4 p-6 text-left transition-all duration-300',
        'hover:scale-[1.02] active:scale-[0.98]',
        variantStyles[variant]
      )}
    >
      <div className="flex w-full items-center justify-between">
        <div className={cn(
          'flex h-12 w-12 items-center justify-center rounded-lg',
          iconVariantStyles[variant]
        )}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
      
      <div>
        <p className={cn('text-4xl font-bold font-mono', valueVariantStyles[variant])}>
          {value}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{title}</p>
      </div>
    </button>
  );
}
