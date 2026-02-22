/*
 * Settings — System configuration, integrations, and team management
 */
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { motion } from 'framer-motion';
import {
  Settings, Key, Users, Webhook, Database, Shield, Bell, Palette,
  Globe, CheckCircle2, XCircle, RefreshCw, ExternalLink, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const tabs = [
  { key: 'integrations', label: 'Integrations', icon: Webhook },
  { key: 'api', label: 'API Keys', icon: Key },
  { key: 'team', label: 'Team', icon: Users },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'security', label: 'Security', icon: Shield },
  { key: 'appearance', label: 'Appearance', icon: Palette },
];

const integrations = [
  { name: 'Amazon SP-API', status: 'connected', description: 'Seller Central data, orders, inventory, reports', icon: '🛒', lastSync: '2 min ago' },
  { name: 'Amazon Advertising API', status: 'connected', description: 'PPC campaigns, bid management, reporting', icon: '📊', lastSync: '5 min ago' },
  { name: 'Scale Insights', status: 'connected', description: 'Advanced PPC automation and analytics', icon: '📈', lastSync: '10 min ago' },
  { name: 'Monday.com', status: 'connected', description: 'Task management and workflow automation', icon: '✅', lastSync: '1 min ago' },
  { name: 'Gmail / Google Workspace', status: 'connected', description: 'Email communications and calendar', icon: '📧', lastSync: '3 min ago' },
  { name: 'n8n', status: 'connected', description: 'Workflow orchestration and automation', icon: '⚡', lastSync: '30 sec ago' },
  { name: 'Slack', status: 'connected', description: 'Team notifications and alerts', icon: '💬', lastSync: '1 min ago' },
  { name: 'TikTok Shop', status: 'pending', description: 'Social commerce and content tracking', icon: '🎵', lastSync: 'Not synced' },
  { name: 'Walmart Marketplace', status: 'disconnected', description: 'Multi-channel expansion', icon: '🏪', lastSync: 'Not connected' },
  { name: 'Shopify', status: 'disconnected', description: 'DTC storefront integration', icon: '🛍️', lastSync: 'Not connected' },
];

const teamMembers = [
  { name: 'You (Founder)', role: 'Admin', email: 'founder@sig.com', status: 'active', avatar: 'Y' },
  { name: 'Marcus Chen', role: 'Account Manager', email: 'marcus@sig.com', status: 'active', avatar: 'M' },
  { name: 'Sarah Kim', role: 'PPC Specialist', email: 'sarah@sig.com', status: 'active', avatar: 'S' },
  { name: 'Alex Rivera', role: 'Content Lead', email: 'alex@sig.com', status: 'active', avatar: 'A' },
  { name: 'Jordan Lee', role: 'Operations', email: 'jordan@sig.com', status: 'invited', avatar: 'J' },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('integrations');

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Settings className="w-5 h-5 text-[oklch(0.55_0.25_290)]" />
            Settings
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">System configuration, integrations, and team management</p>
        </div>

        <div className="flex gap-5">
          {/* Sidebar */}
          <div className="w-48 shrink-0 space-y-1">
            {tabs.map(tab => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                className={cn("w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left",
                  activeTab === tab.key ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground hover:bg-accent/10")}>
                <tab.icon className="w-3.5 h-3.5" />{tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 space-y-4">
            {/* Integrations Tab */}
            {activeTab === 'integrations' && (
              <div className="space-y-3">
                <h2 className="text-sm font-semibold">Connected Services</h2>
                {integrations.map((int, i) => (
                  <motion.div key={int.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                    className="rounded-xl border border-border/30 p-4 flex items-center gap-4 hover:border-[oklch(0.55_0.25_290_/_20%)] transition-all"
                    style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                    <span className="text-2xl">{int.icon}</span>
                    <div className="flex-1">
                      <div className="text-xs font-semibold">{int.name}</div>
                      <div className="text-[10px] text-muted-foreground">{int.description}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] text-muted-foreground/50">{int.lastSync}</span>
                      {int.status === 'connected' && (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[oklch(0.72_0.19_155_/_10%)] text-[oklch(0.72_0.19_155)] text-[9px] font-medium">
                          <CheckCircle2 className="w-3 h-3" /> Connected
                        </span>
                      )}
                      {int.status === 'pending' && (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[9px] font-medium">
                          <RefreshCw className="w-3 h-3" /> Pending
                        </span>
                      )}
                      {int.status === 'disconnected' && (
                        <button className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/20 text-muted-foreground text-[9px] font-medium hover:text-foreground transition-colors">
                          Connect <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* API Keys Tab */}
            {activeTab === 'api' && (
              <div className="space-y-4">
                <h2 className="text-sm font-semibold">API Keys</h2>
                {[
                  { name: 'SP-API Refresh Token', value: '••••••••••••••••••••a7f3', created: 'Jan 15, 2026', expires: 'Never' },
                  { name: 'Advertising API Client ID', value: '••••••••••••••••••••b2d1', created: 'Jan 15, 2026', expires: 'Never' },
                  { name: 'n8n Webhook Secret', value: '••••••••••••••••••••c4e8', created: 'Feb 1, 2026', expires: 'Mar 1, 2027' },
                  { name: 'Anthropic API Key', value: '••••••••••••••••••••d9f2', created: 'Feb 10, 2026', expires: 'Never' },
                ].map((key, i) => (
                  <div key={key.name} className="rounded-xl border border-border/30 p-4" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold">{key.name}</span>
                      <div className="flex items-center gap-2">
                        <button className="text-[10px] text-[oklch(0.65_0.20_290)] hover:underline">Reveal</button>
                        <button className="text-[10px] text-[oklch(0.65_0.22_15)] hover:underline">Revoke</button>
                      </div>
                    </div>
                    <div className="font-mono text-[10px] text-muted-foreground bg-accent/10 px-2 py-1 rounded">{key.value}</div>
                    <div className="flex items-center gap-4 mt-2 text-[9px] text-muted-foreground/50">
                      <span>Created: {key.created}</span>
                      <span>Expires: {key.expires}</span>
                    </div>
                  </div>
                ))}
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white text-xs font-medium transition-colors">
                  <Key className="w-3.5 h-3.5" /> Generate New Key
                </button>
              </div>
            )}

            {/* Team Tab */}
            {activeTab === 'team' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold">Team Members</h2>
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white text-xs font-medium transition-colors">
                    <Users className="w-3.5 h-3.5" /> Invite Member
                  </button>
                </div>
                {teamMembers.map((member, i) => (
                  <div key={member.name} className="rounded-xl border border-border/30 p-4 flex items-center gap-4" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                    <div className="w-8 h-8 rounded-full bg-[oklch(0.55_0.25_290_/_20%)] flex items-center justify-center text-xs font-bold text-[oklch(0.65_0.20_290)]">
                      {member.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-semibold">{member.name}</div>
                      <div className="text-[10px] text-muted-foreground">{member.email}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[9px] font-medium bg-accent/20 text-muted-foreground">{member.role}</span>
                    <span className={cn("px-2 py-0.5 rounded-full text-[9px] font-medium",
                      member.status === 'active' ? "bg-[oklch(0.72_0.19_155_/_10%)] text-[oklch(0.72_0.19_155)]" : "bg-amber-500/10 text-amber-400")}>
                      {member.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-4">
                <h2 className="text-sm font-semibold">Notification Preferences</h2>
                {[
                  { label: 'Critical Alerts', description: 'Stockouts, listing hijacks, account health issues', enabled: true },
                  { label: 'PPC Anomalies', description: 'ACOS spikes, budget caps, bid war detection', enabled: true },
                  { label: 'Review Alerts', description: 'Negative review clusters, rating drops', enabled: true },
                  { label: 'Social Mentions', description: 'Viral content detection, halo events', enabled: true },
                  { label: 'Task Updates', description: 'Monday.com task status changes', enabled: false },
                  { label: 'Daily Digest', description: 'End-of-day portfolio summary', enabled: true },
                  { label: 'Weekly Report', description: 'Weekly performance report', enabled: true },
                ].map((pref, i) => (
                  <div key={pref.label} className="rounded-xl border border-border/30 p-4 flex items-center justify-between" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                    <div>
                      <div className="text-xs font-semibold">{pref.label}</div>
                      <div className="text-[10px] text-muted-foreground">{pref.description}</div>
                    </div>
                    <div className={cn("w-10 h-5 rounded-full relative cursor-pointer transition-colors",
                      pref.enabled ? "bg-[oklch(0.55_0.25_290)]" : "bg-accent/30")}>
                      <div className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all",
                        pref.enabled ? "left-5.5" : "left-0.5")} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="space-y-4">
                <h2 className="text-sm font-semibold">Security Settings</h2>
                <div className="rounded-xl border border-border/30 p-4 space-y-3" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold">Two-Factor Authentication</div>
                      <div className="text-[10px] text-muted-foreground">Add an extra layer of security</div>
                    </div>
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[oklch(0.72_0.19_155_/_10%)] text-[oklch(0.72_0.19_155)] text-[9px] font-medium">
                      <CheckCircle2 className="w-3 h-3" /> Enabled
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border/20">
                    <div>
                      <div className="text-xs font-semibold">Session Timeout</div>
                      <div className="text-[10px] text-muted-foreground">Auto-logout after inactivity</div>
                    </div>
                    <span className="text-xs text-muted-foreground">24 hours</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border/20">
                    <div>
                      <div className="text-xs font-semibold">IP Whitelist</div>
                      <div className="text-[10px] text-muted-foreground">Restrict access to specific IPs</div>
                    </div>
                    <span className="text-[10px] text-muted-foreground">Not configured</span>
                  </div>
                </div>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div className="space-y-4">
                <h2 className="text-sm font-semibold">Appearance</h2>
                <div className="rounded-xl border border-border/30 p-4" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                  <div className="text-xs font-semibold mb-3">Theme</div>
                  <div className="flex items-center gap-3">
                    {[
                      { label: 'Dark Navy', active: true, bg: 'oklch(0.14 0.025 260)' },
                      { label: 'Midnight', active: false, bg: 'oklch(0.10 0.01 260)' },
                      { label: 'Light', active: false, bg: 'oklch(0.97 0.005 260)' },
                    ].map(theme => (
                      <button key={theme.label} className={cn("w-20 h-14 rounded-lg border-2 transition-all flex items-end p-1.5",
                        theme.active ? "border-[oklch(0.55_0.25_290)]" : "border-border/30 hover:border-border/50")}
                        style={{ backgroundColor: theme.bg }}>
                        <span className={cn("text-[9px] font-medium", theme.bg.includes('0.97') ? "text-gray-800" : "text-white/70")}>{theme.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
