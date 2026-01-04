import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  MapPin,
  Smartphone,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  Bell,
  Search,
  Sun,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';
import { Input } from '../ui/Input';
import { ROUTES } from '../../config/routes';
import { cn } from '../../lib/utils';

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps): JSX.Element => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      {/* Left Sidebar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col flex-shrink-0">
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-text-primary">TruePas</h1>
              <p className="text-xs text-text-secondary">Merchant Portal</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <Link
            to={ROUTES.DASHBOARD}
            className={cn(
              'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
              isActive(ROUTES.DASHBOARD)
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:bg-card hover:text-text-primary'
            )}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard</span>
          </Link>

          <div className="pt-4">
            <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide px-4 mb-2">
              Operations
            </p>
            <div className="space-y-1">
              <Link
                to={ROUTES.LOCATIONS}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors',
                  isActive(ROUTES.LOCATIONS)
                    ? 'bg-primary/20 text-primary'
                    : 'text-text-secondary hover:bg-card hover:text-text-primary'
                )}
              >
                <MapPin size={20} />
                <span>Locations</span>
              </Link>
              <Link
                to={ROUTES.DEVICE_HUB}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors',
                  isActive(ROUTES.DEVICE_HUB)
                    ? 'bg-primary/20 text-primary'
                    : 'text-text-secondary hover:bg-card hover:text-text-primary'
                )}
              >
                <Smartphone size={20} />
                <span>Device Hub</span>
              </Link>
              <Link
                to={ROUTES.TEAM_MANAGEMENT}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors',
                  isActive(ROUTES.TEAM_MANAGEMENT)
                    ? 'bg-primary/20 text-primary'
                    : 'text-text-secondary hover:bg-card hover:text-text-primary'
                )}
              >
                <Users size={20} />
                <span>Team Management</span>
              </Link>
            </div>
          </div>

          <div className="pt-4">
            <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide px-4 mb-2">
              System
            </p>
            <div className="space-y-1">
              <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-text-secondary hover:bg-card hover:text-text-primary transition-colors">
                <BarChart3 size={20} />
                <span>Reports & Analytics</span>
              </button>
              <Link
                to={ROUTES.SETTINGS}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors',
                  isActive(ROUTES.SETTINGS)
                    ? 'bg-primary/20 text-primary'
                    : 'text-text-secondary hover:bg-card hover:text-text-primary'
                )}
              >
                <Settings size={20} />
                <span>Settings</span>
              </Link>
              <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-text-secondary hover:bg-card hover:text-text-primary transition-colors">
                <HelpCircle size={20} />
                <span>Support</span>
              </button>
            </div>
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex-shrink-0"></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">Michael Ross</p>
              <p className="text-xs text-text-secondary truncate">Root Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="border-b border-border bg-card px-6 py-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-6 flex-1">
            {/* Company Selector */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-primary flex items-center justify-center text-white font-bold">
                ABC
              </div>
              <div>
                <button className="flex items-center gap-1 text-text-primary font-medium hover:text-primary">
                  ABC Corporation
                  <ChevronDown size={16} />
                </button>
                <p className="text-xs text-text-secondary">Enterprise Plan</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
                <Input
                  placeholder="Search locations, terminals..."
                  className="pl-10 bg-background"
                />
              </div>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-text-secondary hover:text-text-primary transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
              <Settings size={20} />
            </button>
            <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
              <Sun size={20} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

