import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Edit,
  XCircle,
  Mail,
  Clock,
  Fingerprint,
  Shield,
  Key,
  Users,
  Download,
  Check,
  X,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { EditMemberModal } from '../components/team/EditMemberModal';
import { DeactivateMemberModal } from '../components/team/DeactivateMemberModal';
import { ROUTES } from '../config/routes';
import { cn } from '../lib/utils';

interface Capability {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
}

export const MemberDetails = (): JSX.Element => {
  const { id } = useParams<{ id: string }>();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeactivateModalOpen, setIsDeactivateModalOpen] = useState(false);
  const [memberData, setMemberData] = useState({
    id: id || '1',
    name: 'Sarah Jenkins',
    email: 'sarah@company.com',
    role: 'ADMIN',
    title: 'Head of Operations',
    avatar: 'SJ',
    addedDate: 'Oct 24, 2023',
    lastLogin: 'Today, 9:42 AM',
    userId: 'usr_83920_abX92',
    locations: ['Orlando HQ', 'Miami Terminal B', 'New York Office', 'Chicago Branch'],
  });

  // Mock data - in real app, this would come from API based on id
  const member = memberData;

  const capabilities: Capability[] = [
    {
      id: '1',
      name: 'Manage Billing',
      description: 'Can view invoices and update payment methods.',
      enabled: true,
    },
    {
      id: '2',
      name: 'Invite Members',
      description: 'Can add new users to the team.',
      enabled: true,
    },
    {
      id: '3',
      name: 'View API Keys',
      description: 'Read-only access to production keys.',
      enabled: true,
    },
    {
      id: '4',
      name: 'Manage Webhooks',
      description: 'Configure endpoint URLs.',
      enabled: true,
    },
    {
      id: '5',
      name: 'Delete Account',
      description: 'Root capability only.',
      enabled: false,
    },
  ];

  const recentActivities = [
    {
      id: '1',
      icon: Key,
      action: 'Updated API Key configuration',
      time: '2h ago',
    },
    {
      id: '2',
      icon: Users,
      action: 'Invited new member **John Doe**',
      time: '5h ago',
    },
    {
      id: '3',
      icon: Download,
      action: 'Downloaded invoice #INV-2023-001',
      time: '1d ago',
    },
  ];

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'ADMIN':
      case 'Admin':
        return 'bg-blue-500/20 text-blue-500 border-blue-500/50';
      case 'Manager':
        return 'bg-blue-500/20 text-blue-500 border-blue-500/50';
      case 'Viewer':
        return 'bg-gray-500/20 text-gray-500 border-gray-500/50';
      default:
        return 'bg-gray-500/20 text-gray-500 border-gray-500/50';
    }
  };

  const handleSaveMember = (data: {
    firstName: string;
    lastName: string;
    email: string;
    role: 'Admin' | 'Manager' | 'Viewer';
    locations: string[];
  }) => {
    // Update local state (in real app, this would be an API call)
    setMemberData({
      ...memberData,
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      role: data.role,
      locations: data.locations,
    });
  };

  const handleDeactivateMember = () => {
    // Deactivate member (in real app, this would be an API call)
    // For now, we'll just show a success message or update state
    console.log('Member deactivated:', memberData.name);
    // You could update memberData to include a status field if needed
  };

  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Breadcrumbs */}
          <Link
            to={ROUTES.TEAM_MANAGEMENT}
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Team</span>
            <span className="text-text-secondary">/</span>
            <span className="text-text-primary">Member Details</span>
          </Link>

          {/* Header with Actions */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-text-primary">Member Details</h2>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                className="border-red-500/50 text-red-500 hover:bg-red-500/20 flex items-center gap-2"
                onClick={() => setIsDeactivateModalOpen(true)}
              >
                <XCircle size={16} />
                Revoke Access
              </Button>
              <Button
                className="flex items-center gap-2"
                onClick={() => setIsEditModalOpen(true)}
              >
                <Edit size={16} />
                Edit Member
              </Button>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Profile, Identity, Activity */}
            <div className="lg:col-span-2 space-y-6">
              {/* User Profile Card */}
              <Card>
                <div className="flex items-start gap-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                      {member.avatar}
                    </div>
                    <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 rounded-full border-4 border-card"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-text-primary">{member.name}</h3>
                      <span
                        className={cn(
                          'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border',
                          getRoleBadgeColor(member.role)
                        )}
                      >
                        {member.role}
                      </span>
                    </div>
                    <p className="text-text-secondary mb-4">{member.title}</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <Mail size={16} />
                        <span>{member.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <Clock size={16} />
                        <span>Added {member.addedDate}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Identity & Security Card */}
              <Card>
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <Fingerprint className="w-5 h-5 text-text-secondary" />
                    <h3 className="text-lg font-semibold text-text-primary">Identity & Security</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-text-secondary uppercase mb-1">
                        USER ID
                      </p>
                      <div className="px-3 py-2 bg-card border border-border rounded-lg">
                        <p className="text-sm font-mono text-text-primary">{member.userId}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text-secondary uppercase mb-1">
                        LAST LOGIN
                      </p>
                      <p className="text-sm text-text-primary">{member.lastLogin}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text-secondary uppercase mb-1">ROLE</p>
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-purple-500" />
                        <span className="text-sm text-text-primary">Organization Admin</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text-secondary uppercase mb-2">
                        ASSIGNED LOCATIONS
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {member.locations.slice(0, 2).map((location, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 rounded-full bg-card border border-border text-xs text-text-secondary"
                          >
                            {location}
                          </span>
                        ))}
                        {member.locations.length > 2 && (
                          <span className="px-2 py-1 rounded-full bg-card border border-border text-xs text-text-secondary">
                            +{member.locations.length - 2} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Recent Activity Card */}
              <Card>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-text-primary">Recent Activity</h3>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center flex-shrink-0">
                          <activity.icon className="w-4 h-4 text-text-secondary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-text-primary">{activity.action}</p>
                          <p className="text-xs text-text-secondary mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>

            {/* Right Column - Capabilities */}
            <div>
              <Card>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-text-secondary" />
                    <h3 className="text-lg font-semibold text-text-primary">Capabilities</h3>
                  </div>
                  <p className="text-sm text-text-secondary">
                    Effective permissions based on <span className="font-semibold text-text-primary">Admin</span> role.
                  </p>
                  <div className="space-y-4">
                    {capabilities.map((capability) => (
                      <div key={capability.id} className="space-y-1">
                        <div className="flex items-start gap-2">
                          {capability.enabled ? (
                            <Check className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                          ) : (
                            <X className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <p className="text-sm font-medium text-text-primary">
                              {capability.name}
                            </p>
                            <p className="text-xs text-text-secondary mt-1">
                              {capability.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Member Modal */}
      <EditMemberModal
        open={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        member={{
          id: member.id,
          name: member.name,
          email: member.email,
          role: member.role,
          locations: member.locations,
          avatar: member.avatar,
        }}
        onSave={handleSaveMember}
      />

      {/* Deactivate Member Modal */}
      <DeactivateMemberModal
        open={isDeactivateModalOpen}
        onClose={() => setIsDeactivateModalOpen(false)}
        memberName={member.name}
        onDeactivate={handleDeactivateMember}
      />
    </DashboardLayout>
  );
};

