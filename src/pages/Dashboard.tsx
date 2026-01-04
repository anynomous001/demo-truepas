import { useNavigate, Link } from 'react-router-dom';
import {
  UserPlus,
  Plus,
  MapPin,
  MapPin as MapPinIcon,
  TrendingUp,
  AlertTriangle,
  Battery,
  Info,
  Filter,
  ArrowRight,
  Users,
  CheckCircle2,
  Smartphone,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { ROUTES } from '../config/routes';
import { cn } from '../lib/utils';

export const Dashboard = (): JSX.Element => {
  const navigate = useNavigate();

  const handleInviteMember = () => {
    navigate(`${ROUTES.TEAM_MANAGEMENT}?invite=true`);
  };

  const handleAddLocation = () => {
    navigate(`${ROUTES.LOCATIONS}?add=true`);
  };

  const locations = [
    {
      name: 'Orlando Theme Park A',
      checkIns: 4281,
      successRate: 99.2,
      terminals: { active: 45, total: 45 },
      status: 'online',
      icon: '🎢',
    },
    {
      name: 'Miami Port Terminal B',
      checkIns: 3842,
      successRate: 98.5,
      terminals: { active: 32, total: 32 },
      status: 'online',
      icon: '🚢',
    },
    {
      name: 'Vegas Resort & Casino',
      checkIns: 2109,
      successRate: 94.1,
      terminals: { active: 28, total: 30 },
      status: 'maintenance',
      icon: '🎰',
    },
    {
      name: 'LAX Terminal 4 Gate',
      checkIns: 1940,
      successRate: 97.8,
      terminals: { active: 15, total: 15 },
      status: 'online',
      icon: '✈️',
    },
    {
      name: 'Austin Convention Ctr',
      checkIns: 982,
      successRate: 88.5,
      terminals: { active: 10, total: 12 },
      status: 'issues',
      icon: '🏛️',
    },
  ];

  const alerts = [
    {
      type: 'error',
      icon: AlertTriangle,
      title: 'Terminal #402 Connectivity Lost',
      location: 'Austin Convention Ctr',
      time: '12 mins ago',
    },
    {
      type: 'warning',
      icon: AlertTriangle,
      title: 'Firmware Update Required',
      location: '5 Terminals at Vegas Resort',
      time: '1 hour ago',
    },
    {
      type: 'warning',
      icon: Battery,
      title: 'Low Battery Warning (15%)',
      location: 'Mobile Terminal #22',
      time: '2 hours ago',
    },
    {
      type: 'info',
      icon: Info,
      title: 'Weekly Report Generated',
      location: 'System',
      time: '4 hours ago',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-500/20 text-green-500 border-green-500/50';
      case 'maintenance':
        return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50';
      case 'issues':
        return 'bg-red-500/20 text-red-500 border-red-500/50';
      default:
        return 'bg-gray-500/20 text-gray-500 border-gray-500/50';
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'error':
        return 'bg-red-500/20 border-red-500/50';
      case 'warning':
        return 'bg-yellow-500/20 border-yellow-500/50';
      case 'info':
        return 'bg-blue-500/20 border-blue-500/50';
      default:
        return 'bg-gray-500/20 border-gray-500/50';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Dashboard Overview Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-text-primary">Dashboard Overview</h2>
                <p className="text-text-secondary mt-1">Real-time operational status for Oct 24, 2023.</p>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  className="flex items-center gap-2"
                  onClick={handleInviteMember}
                >
                  <UserPlus size={16} />
                  Invite Member
                </Button>
                <Button variant="secondary" size="sm" className="flex items-center gap-2">
                  <Plus size={16} />
                  Add Terminal
                </Button>
                <Button
                  size="sm"
                  className="flex items-center gap-2"
                  onClick={handleAddLocation}
                >
                  <MapPinIcon size={16} />
                  Add Location
                </Button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Total Check-ins */}
              <Card>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-text-secondary mb-1">Total Check-ins</p>
                    <p className="text-2xl font-bold text-text-primary">15,247</p>
                    <div className="flex items-center gap-1 mt-2 text-green-500 text-sm">
                      <TrendingUp size={14} />
                      <span>↑ 12% vs last week</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-500" />
                  </div>
                </div>
              </Card>

              {/* Success Rate */}
              <Card>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-text-secondary mb-1">Success Rate</p>
                    <p className="text-2xl font-bold text-text-primary">98.1%</p>
                    <div className="flex items-center gap-1 mt-2 text-green-500 text-sm">
                      <TrendingUp size={14} />
                      <span>↑ 0.5% vs last week</span>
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
                  <div>
                    <p className="text-sm text-text-secondary mb-1">Active Terminals</p>
                    <p className="text-2xl font-bold text-text-primary">247 /250</p>
                    <div className="flex items-center gap-1 mt-2 text-yellow-500 text-sm">
                      <TrendingUp size={14} className="rotate-180" />
                      <span>↓ -1% vs last week</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-yellow-500" />
                  </div>
                </div>
              </Card>

              {/* Active Locations */}
              <Card>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-text-secondary mb-1">Active Locations</p>
                    <p className="text-2xl font-bold text-text-primary">12 /12</p>
                    <div className="flex items-center gap-1 mt-2 text-text-secondary text-sm">
                      <span>— 0% vs last week</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-purple-500" />
                  </div>
                </div>
              </Card>
            </div>

            {/* Location Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Location Table */}
              <div className="lg:col-span-2">
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-text-primary">Location Performance</h3>
                    <Link
                      to={ROUTES.LOCATIONS}
                      className="text-sm text-primary hover:underline flex items-center gap-1"
                    >
                      View All Locations
                      <ArrowRight size={14} />
                    </Link>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary uppercase">
                            Location Name
                          </th>
                          <th className="text-right py-3 px-4 text-xs font-semibold text-text-secondary uppercase">
                            Check-ins
                          </th>
                          <th className="text-right py-3 px-4 text-xs font-semibold text-text-secondary uppercase">
                            Success %
                          </th>
                          <th className="text-right py-3 px-4 text-xs font-semibold text-text-secondary uppercase">
                            Terminals
                          </th>
                          <th className="text-right py-3 px-4 text-xs font-semibold text-text-secondary uppercase">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {locations.map((location, index) => (
                          <tr
                            key={index}
                            className="border-b border-border hover:bg-card/50 transition-colors"
                          >
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-card flex items-center justify-center text-lg">
                                  {location.icon}
                                </div>
                                <span className="text-sm font-medium text-text-primary">
                                  {location.name}
                                </span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-right text-sm text-text-primary">
                              {location.checkIns.toLocaleString()}
                            </td>
                            <td className="py-4 px-4 text-right">
                              <span
                                className={cn('text-sm font-medium', {
                                  'text-green-500': location.successRate >= 95,
                                  'text-yellow-500': location.successRate >= 90 && location.successRate < 95,
                                  'text-red-500': location.successRate < 90,
                                })}
                              >
                                {location.successRate}%
                              </span>
                            </td>
                            <td className="py-4 px-4 text-right text-sm text-text-primary">
                              {location.terminals.active}/{location.terminals.total}
                            </td>
                            <td className="py-4 px-4 text-right">
                              <span
                                className={cn(
                                  'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border',
                                  getStatusColor(location.status)
                                )}
                              >
                                {location.status.charAt(0).toUpperCase() + location.status.slice(1)}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>

              {/* System Alerts Sidebar */}
              <div>
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-text-primary">System Alerts</h3>
                    <button className="p-1 text-text-secondary hover:text-text-primary">
                      <Filter size={18} />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {alerts.map((alert, index) => (
                      <div
                        key={index}
                        className={cn(
                          'p-4 rounded-lg border',
                          getAlertColor(alert.type)
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <alert.icon
                            className={cn('w-5 h-5 flex-shrink-0 mt-0.5', {
                              'text-red-500': alert.type === 'error',
                              'text-yellow-500': alert.type === 'warning',
                              'text-blue-500': alert.type === 'info',
                            })}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-text-primary mb-1">
                              {alert.title}
                            </p>
                            <p className="text-xs text-text-secondary">
                              {alert.location} - {alert.time}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="mt-6 w-full text-sm text-primary hover:underline flex items-center justify-center gap-1">
                    View Alert History
                    <ArrowRight size={14} />
                  </button>
                </Card>
              </div>
            </div>
          </div>
      </div>
    </DashboardLayout>
  );
};

