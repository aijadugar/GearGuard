import { NavLink } from '@/components/NavLink';
import { 
  LayoutDashboard, 
  Wrench, 
  Users, 
  Cog, 
  ClipboardList,
  Calendar,
  List,
  Shield,
  LogOut
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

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
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  // Get user initials from email or metadata
  const userName = user?.user_metadata?.name || user?.email?.split('@')[0] || 'User';
  const initials = userName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
  const userRole = user?.user_metadata?.role || 'user';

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

        {/* Footer with User Info */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20">
              <span className="text-sm font-semibold text-primary">{initials}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{userName}</p>
              <p className="text-xs text-muted-foreground truncate capitalize">{userRole}</p>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleLogout}
              className="text-muted-foreground hover:text-destructive"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
