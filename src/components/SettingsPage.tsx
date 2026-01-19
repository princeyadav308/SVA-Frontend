import { ArrowLeft, Users, Bell, Wifi, Shield, Database, Save } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Label } from './ui/label';
import { Badge } from './ui/badge';

interface SettingsPageProps {
  onBack: () => void;
}

const users = [
  { name: 'Admin User', email: 'admin@samudranatra.com', role: 'Administrator', status: 'Active' },
  { name: 'Fleet Manager', email: 'fleet@samudranatra.com', role: 'Manager', status: 'Active' },
  { name: 'Safety Officer', email: 'safety@samudranatra.com', role: 'Operator', status: 'Active' },
  { name: 'View Only User', email: 'viewer@samudranatra.com', role: 'Viewer', status: 'Inactive' },
];

export function SettingsPage({ onBack }: SettingsPageProps) {
  return (
    <div className="h-screen w-screen flex flex-col bg-background">
      {/* Header */}
      <div className="glassmorphism border-b border-primary/20 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="h-8 w-px bg-border" />
            <div>
              <h1 className="text-foreground">Settings</h1>
              <p className="text-sm text-muted-foreground">Manage system configuration and preferences</p>
            </div>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        <Tabs defaultValue="users" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="users">
              <Users className="w-4 h-4 mr-2" />
              Users
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="hardware">
              <Wifi className="w-4 h-4 mr-2" />
              Hardware Sync
            </TabsTrigger>
            <TabsTrigger value="security">
              <Shield className="w-4 h-4 mr-2" />
              Security
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-foreground mb-1">User Management</h3>
                <p className="text-sm text-muted-foreground">Manage user accounts and permissions</p>
              </div>
              <Button className="bg-primary hover:bg-primary/90">
                <Users className="w-4 h-4 mr-2" />
                Add User
              </Button>
            </div>

            <div className="glassmorphism rounded-xl overflow-hidden">
              <div className="divide-y divide-border">
                {users.map((user, i) => (
                  <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-[#0097b2] flex items-center justify-center">
                        <span className="text-background">{user.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-foreground">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline">{user.role}</Badge>
                      <Badge className={user.status === 'Active' ? 'bg-success/20 text-success' : 'bg-muted text-muted-foreground'}>
                        {user.status}
                      </Badge>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <div className="glassmorphism p-6 rounded-xl space-y-6">
              <div>
                <h3 className="text-foreground mb-4">Alert Notifications</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div>
                      <Label htmlFor="critical-alerts" className="text-foreground">Critical Alerts</Label>
                      <p className="text-sm text-muted-foreground">Receive immediate notifications for critical safety alerts</p>
                    </div>
                    <Switch id="critical-alerts" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div>
                      <Label htmlFor="warning-alerts" className="text-foreground">Warning Alerts</Label>
                      <p className="text-sm text-muted-foreground">Get notified about warning-level incidents</p>
                    </div>
                    <Switch id="warning-alerts" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div>
                      <Label htmlFor="info-alerts" className="text-foreground">Information Alerts</Label>
                      <p className="text-sm text-muted-foreground">Receive routine system notifications</p>
                    </div>
                    <Switch id="info-alerts" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-foreground mb-4">Notification Channels</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div>
                      <Label htmlFor="email-notif" className="text-foreground">Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">Send alerts to registered email addresses</p>
                    </div>
                    <Switch id="email-notif" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div>
                      <Label htmlFor="sms-notif" className="text-foreground">SMS Notifications</Label>
                      <p className="text-sm text-muted-foreground">Send critical alerts via SMS</p>
                    </div>
                    <Switch id="sms-notif" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div>
                      <Label htmlFor="push-notif" className="text-foreground">Push Notifications</Label>
                      <p className="text-sm text-muted-foreground">Browser and mobile push notifications</p>
                    </div>
                    <Switch id="push-notif" defaultChecked />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-foreground mb-4">Email Recipients</h3>
                <div className="space-y-3">
                  <Input 
                    placeholder="Enter email address"
                    className="bg-input-background border-border"
                  />
                  <div className="flex flex-wrap gap-2">
                    {['admin@samudranatra.com', 'fleet@samudranatra.com', 'safety@samudranatra.com'].map((email, i) => (
                      <Badge key={i} variant="outline" className="px-3 py-1">
                        {email}
                        <button className="ml-2 text-muted-foreground hover:text-foreground">×</button>
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Hardware Sync Tab */}
          <TabsContent value="hardware" className="space-y-6">
            <div className="glassmorphism p-6 rounded-xl">
              <h3 className="text-foreground mb-4">Connected Vessels</h3>
              <div className="space-y-3">
                {[
                  { name: 'MV Pacific Dawn', status: 'Connected', cameras: 6, lastSync: '2 min ago' },
                  { name: 'MV Atlantic Star', status: 'Connected', cameras: 5, lastSync: '5 min ago' },
                  { name: 'MV Boston', status: 'Connected', cameras: 6, lastSync: '1 min ago' },
                  { name: 'MV Nordic Explorer', status: 'Connected', cameras: 6, lastSync: '3 min ago' },
                  { name: 'MV Southern Cross', status: 'Weak Signal', cameras: 4, lastSync: '12 min ago' },
                ].map((vessel, i) => (
                  <div key={i} className="p-4 rounded-lg bg-muted/30 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 rounded-full" style={{ 
                        backgroundColor: vessel.status === 'Connected' ? '#00e676' : '#ffd740' 
                      }} />
                      <div>
                        <p className="text-foreground">{vessel.name}</p>
                        <p className="text-sm text-muted-foreground">{vessel.cameras} cameras • Last sync: {vessel.lastSync}</p>
                      </div>
                    </div>
                    <Badge className={vessel.status === 'Connected' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'}>
                      {vessel.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="glassmorphism p-6 rounded-xl">
              <h3 className="text-foreground mb-4">Sync Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <Label htmlFor="auto-sync" className="text-foreground">Automatic Sync</Label>
                    <p className="text-sm text-muted-foreground">Automatically sync with vessel hardware</p>
                  </div>
                  <Switch id="auto-sync" defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <Label htmlFor="offline-mode" className="text-foreground">Offline Cache</Label>
                    <p className="text-sm text-muted-foreground">Cache data when connection is lost</p>
                  </div>
                  <Switch id="offline-mode" defaultChecked />
                </div>
                <div className="p-4 rounded-lg bg-muted/30">
                  <Label htmlFor="sync-interval" className="text-foreground mb-3 block">Sync Interval</Label>
                  <select 
                    id="sync-interval"
                    className="w-full p-2 rounded-lg bg-input-background border border-border text-foreground"
                  >
                    <option>Every 1 minute</option>
                    <option>Every 5 minutes</option>
                    <option>Every 15 minutes</option>
                    <option>Every 30 minutes</option>
                  </select>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <div className="glassmorphism p-6 rounded-xl">
              <h3 className="text-foreground mb-4">Authentication & Access</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <Label htmlFor="2fa" className="text-foreground">Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">Require 2FA for all user logins</p>
                  </div>
                  <Switch id="2fa" defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <Label htmlFor="sso" className="text-foreground">Single Sign-On (SSO)</Label>
                    <p className="text-sm text-muted-foreground">Enable Azure AD or Google Workspace SSO</p>
                  </div>
                  <Switch id="sso" defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <Label htmlFor="session-timeout" className="text-foreground">Session Timeout</Label>
                    <p className="text-sm text-muted-foreground">Auto-logout after period of inactivity</p>
                  </div>
                  <Switch id="session-timeout" defaultChecked />
                </div>
              </div>
            </div>

            <div className="glassmorphism p-6 rounded-xl">
              <h3 className="text-foreground mb-4">Data & Privacy</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <Label htmlFor="encrypt" className="text-foreground">End-to-End Encryption</Label>
                    <p className="text-sm text-muted-foreground">Encrypt all data transmissions</p>
                  </div>
                  <Switch id="encrypt" defaultChecked disabled />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <Label htmlFor="audit-log" className="text-foreground">Audit Logging</Label>
                    <p className="text-sm text-muted-foreground">Track all user actions and system changes</p>
                  </div>
                  <Switch id="audit-log" defaultChecked />
                </div>
                <div className="p-4 rounded-lg bg-muted/30">
                  <Label className="text-foreground mb-3 block">Data Retention Period</Label>
                  <select className="w-full p-2 rounded-lg bg-input-background border border-border text-foreground">
                    <option>30 days</option>
                    <option>90 days</option>
                    <option>180 days</option>
                    <option>1 year</option>
                    <option>Indefinite</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="glassmorphism p-6 rounded-xl">
              <h3 className="text-foreground mb-4">API & Integration</h3>
              <div className="space-y-3">
                <div className="p-4 rounded-lg bg-muted/30">
                  <Label className="text-foreground mb-2 block">API Key</Label>
                  <div className="flex gap-2">
                    <Input 
                      type="password"
                      value="samudranatra_sk_live_••••••••••••••••"
                      readOnly
                      className="flex-1 bg-input-background border-border"
                    />
                    <Button variant="outline">Regenerate</Button>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-muted/30">
                  <Label className="text-foreground mb-2 block">Webhook URL</Label>
                  <Input 
                    placeholder="https://your-domain.com/webhook"
                    className="bg-input-background border-border"
                  />
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
