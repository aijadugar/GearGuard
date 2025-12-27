import { NavLink } from '@/components/NavLink';
import { 
  LayoutDashboard, 
  Wrench, 
  Users, 
  Cog, 
  ClipboardList,
  Calendar,
  List,
  Shield
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Equipment', href: '/equipment', icon: Cog },
  { name: 'Teams', href: '/teams', icon: Users },
  { 
    name: 'Maintenance', 
    icon: Wrench,
    children: [
      { name: 'Kanban Board', href: '/maintenance/kanban', icon: ClipboardList },
      { name: 'Calendar', href: '/maintenance/calendar', icon: Calendar },
      { name: 'List View', href: '/maintenance/list', icon: List },
    ]
  },
];

export function AppSidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-sidebar-border bg-sidebar">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Shield className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">GearGuard</h1>
            <p className="text-xs text-muted-foreground">Maintenance Tracker</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navigation.map((item) => (
            <div key={item.name}>
              {item.children ? (
                <div className="space-y-1">
                  <div className="flex items-center gap-3 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <item.icon className="h-4 w-4" />
                    {item.name}
                  </div>
                  <div className="ml-4 space-y-1 border-l border-sidebar-border pl-3">
                    {item.children.map((child) => (
                      <NavLink key={child.href} to={child.href}>
                        <child.icon className="h-4 w-4" />
                        {child.name}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink to={item.href}>
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </NavLink>
              )}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20">
              <span className="text-sm font-semibold text-primary">JS</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">John Smith</p>
              <p className="text-xs text-muted-foreground truncate">Admin</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
