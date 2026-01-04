import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Settings,
  Plus,
  MapPin,
  Clock,
  Calendar,
  TrendingUp,
  CheckCircle2,
  Smartphone,
  Search,
  MoreVertical,
  Wifi,
  WifiOff,
  AlertTriangle,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { EditLocationModal } from '../components/location/EditLocationModal';
import { ROUTES } from '../config/routes';

interface Terminal {
  id: string;
  name: string;
  description: string;
  status: 'online' | 'offline' | 'warning';
  lastActivity: string;
  checkIns: number;
}

export const LocationDetails = (): JSX.Element => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Mock data - in real app, this would come from API based on id
  const location = {
    id: 'SF-HQ-001',
    name: 'Main Entrance (SF HQ)',
    status: 'active',
    type: 'Corporate Headquarters',
    address: '123 Tech Blvd, Suite 100 San Francisco, CA 94107',
    manager: {
      name: 'Sarah Jenkins',
      avatar: 'SJ',
    },
    timezone: 'Pacific Time (UTC-8)',
    operatingHours: '09:00 AM - 05:00 PM',
    totalScans: 1240,
    scansTrend: 12,
    successRate: 98.5,
    activeTerminals: 4,
    totalTerminals: 4,
    expectedDailyVolume: 500,
  };

  const terminals: Terminal[] = [
    {
      id: 'T-800-Alpha',
      name: 'T-800-Alpha',
      description: 'Front Desk (Left Side)',
      status: 'online',
      lastActivity: '2m ago',
      checkIns: 342,
    },
    {
      id: 'T-800-Beta',
      name: 'T-800-Beta',
      description: 'Front Desk (Right Side)',
      status: 'online',
      lastActivity: '5m ago',
      checkIns: 289,
    },
    {
      id: 'V-Scanner-01',
      name: 'V-Scanner-01',
      description: 'Employee Entrance',
      status: 'offline',
      lastActivity: '4h ago',
      checkIns: 12,
    },
    {
      id: 'Kiosk-Main-02',
      name: 'Kiosk-Main-02',
      description: 'Lobby Waiting Area',
      status: 'warning',
      lastActivity: '15m ago',
      checkIns: 567,
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
      case 'online':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-500 border border-green-500/50">
            {status === 'active' ? 'Active' : 'ONLINE'}
          </span>
        );
      case 'offline':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/20 text-red-500 border border-red-500/50">
            OFFLINE
          </span>
        );
      case 'warning':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-500 border border-yellow-500/50">
            WARNING
          </span>
        );
      default:
        return null;
    }
  };

  const getTerminalIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <Wifi className="w-5 h-5 text-green-500" />;
      case 'offline':
        return <WifiOff className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      default:
        return <Smartphone className="w-5 h-5 text-text-secondary" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Breadcrumbs */}
          <Link
            to={ROUTES.LOCATIONS}
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Locations</span>
            <span className="text-text-secondary">/</span>
            <span className="text-text-primary">Main Entrance</span>
          </Link>

          {/* Page Header */}
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-text-primary">{location.name}</h1>
                {getStatusBadge(location.status)}
              </div>
              <p className="text-text-secondary">
                Location ID: <span className="font-mono text-text-primary">{location.id}</span> •{' '}
                {location.type}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="secondary"
                className="flex items-center gap-2"
                onClick={() => setIsEditModalOpen(true)}
              >
                <Settings size={16} />
                Settings
              </Button>
              <Button className="flex items-center gap-2">
                <Plus size={16} />
                Add Terminal
              </Button>
            </div>
          </div>

          {/* Location Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <div className="space-y-2">
                <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide">
                  ADDRESS
                </p>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-text-secondary flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-text-primary">{location.address}</p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="space-y-2">
                <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide">
                  MANAGER
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-semibold">
                    {location.manager.avatar}
                  </div>
                  <span className="text-sm text-text-primary">{location.manager.name}</span>
                </div>
              </div>
            </Card>

            <Card>
              <div className="space-y-2">
                <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide">
                  TIMEZONE
                </p>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-text-secondary" />
                  <p className="text-sm text-text-primary">{location.timezone}</p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="space-y-2">
                <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide">
                  OPERATING HOURS
                </p>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-text-secondary" />
                  <p className="text-sm text-text-primary">{location.operatingHours}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Key Performance Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Total Scans */}
            <Card>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-text-secondary mb-1">Total Scans (Today)</p>
                  <p className="text-3xl font-bold text-text-primary">
                    {location.totalScans.toLocaleString()}
                  </p>
                  <div className="flex items-center gap-1 mt-2 text-green-500 text-sm">
                    <TrendingUp size={14} />
                    <span>↑ {location.scansTrend}% vs yesterday</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-1">
                    <div className="w-2 h-2 bg-blue-500 rounded"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded"></div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Success Rate */}
            <Card>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-text-secondary mb-1">Success Rate</p>
                  <p className="text-3xl font-bold text-text-primary">{location.successRate}%</p>
                  <div className="mt-3">
                    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500 rounded-full transition-all"
                        style={{ width: `${location.successRate}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </Card>

            {/* Active Terminals */}
            <Card>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-text-secondary mb-1">Active Terminals</p>
                  <p className="text-3xl font-bold text-text-primary">
                    {location.activeTerminals} /{location.totalTerminals}
                  </p>
                  <p className="text-sm text-green-500 mt-2">All systems operational</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-purple-500" />
                </div>
              </div>
            </Card>
          </div>

          {/* Connected Terminals Section */}
          <Card>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-text-primary">Connected Terminals</h3>
              </div>

              {/* Search Bar */}
              <div className="max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
                  <Input
                    placeholder="Search by ID or Name..."
                    className="pl-10 bg-background"
                  />
                </div>
              </div>

              {/* Terminals Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase">
                        Terminal
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase">
                        Last Activity
                      </th>
                      <th className="text-right py-3 px-4 text-xs font-semibold text-text-secondary uppercase">
                        Check-ins
                      </th>
                      <th className="text-right py-3 px-4 text-xs font-semibold text-text-secondary uppercase">
                        Options
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {terminals.map((terminal) => (
                      <tr
                        key={terminal.id}
                        className="border-b border-border hover:bg-card/50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-card flex items-center justify-center">
                              {getTerminalIcon(terminal.status)}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-text-primary">
                                {terminal.name}
                              </p>
                              <p className="text-xs text-text-secondary">{terminal.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">{getStatusBadge(terminal.status)}</td>
                        <td className="py-4 px-4">
                          <span className="text-sm text-text-secondary">{terminal.lastActivity}</span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <span className="text-sm font-medium text-text-primary">
                            {terminal.checkIns.toLocaleString()}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <button className="p-1 text-text-secondary hover:text-text-primary transition-colors">
                            <MoreVertical size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Edit Location Modal */}
      <EditLocationModal
        open={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSubmit={(data) => {
          console.log('Updated location data:', data);
          // TODO: Update location in store/API
        }}
        onDisable={() => {
          console.log('Disable location');
          // TODO: Handle location disable
          setIsEditModalOpen(false);
        }}
        location={{
          name: location.name,
          address: location.address,
          city: 'San Francisco',
          state: 'CA',
          postalCode: '94107',
          country: 'US',
          expectedDailyVolume: location.expectedDailyVolume,
          operatingHours: location.operatingHours,
        }}
      />
    </DashboardLayout>
  );
};

