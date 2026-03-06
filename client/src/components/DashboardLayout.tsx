/*
 * DashboardLayout — Intelligence Hub Design
 * Persistent sidebar + top bar with brand selector
 * Dark navy with frosted glass, violet/teal accents
 */
import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Ticket, Star, Radio, BookOpen, Video, Brain, Network,
  ChevronLeft, ChevronRight, Activity, Zap, Shield, Eye,
  MessageSquare, Bell, Search, Settings, Menu, Building2,
  Mail, CalendarDays, Ear, FolderOpen, AlertOctagon, ChevronDown,
  CheckSquare, Crosshair, Rocket, Layers
} from 'lucide-react';
import { systemHealth, signals } from '@/lib/mockData';
import { useBrand } from '@/contexts/BrandContext';
import { cn } from '@/lib/utils';

const LOGO_URL = 'https://private-us-east-1.manuscdn.com/sessionFile/wkAPEHYNobXba6xvRlcjwL/sandbox/PgcZzQjVc1jD8RCvbSfR7X_1771797138138_na1fn_c2lnLWxvZ28taWNvbg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvd2tBUEVIWU5vYlhiYTZ4dlJsY2p3TC9zYW5kYm94L1BnY1p6UWpWYzFqRDhSQ3ZiU2ZSN1hfMTc3MTc5NzEzODEzOF9uYTFmbl9jMmxuTFd4dloyOHRhV052YmcucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=enNlwYiJgf1HDGI06UXKetmKW9O3voE40vQCeePwkiqLsyNvAzxJ~N4DyW2uKSIfccc7tML1MoB6CFgnpLexbKUFspe8hk51efBYrKuhUiNjw9NwGs19GzXorDoRvvn-KMBbAUlZ5RrcNli2vKp-bT4P1L38-dRMIRKqezwHiKuR6ezwwmoYbPASxbpZ1ij1qxgAqk~z7j8k8CBYQQ5e9CZiQW5GcjpLG05XgUm50r5hJnxLuvQUq-84Yo5kKnbjyAux2sAEMepKraYCE3PlShCoN-6QfY-BDSqsw1fHsPNwDaUwEh0ejHU84E2B0ZSxgQrRnlkT2L17Mksp8bCvCA__';

const navSections = [
  {
    label: 'Operations',
    items: [
      { path: '/', label: 'Command Center', icon: LayoutDashboard },
      { path: '/brand', label: 'Brand Dashboard', icon: Building2 },
      { path: '/tickets', label: 'Tickets', icon: Ticket },
      { path: '/flags', label: 'Flags & Alerts', icon: AlertOctagon },
    ]
  },
  {
    label: 'PPC',
    items: [
      { path: '/gaps', label: 'Gap Analyzer', icon: Crosshair },
      { path: '/deploy', label: 'Deployment Engine', icon: Rocket },
      { path: '/bundles', label: 'Virtual Bundle Creator', icon: Layers },
    ]
  },
  {
    label: 'Growth',
    items: [
      { path: '/reviews', label: 'Review Engine', icon: Star },
      { path: '/echo', label: 'Echo Chamber', icon: Radio },
      { path: '/playbooks', label: 'Playbooks', icon: BookOpen },
      { path: '/video', label: 'Video Creative', icon: Video },
    ]
  },
  {
    label: 'Workspace',
    items: [
      { path: '/communications', label: 'Communications', icon: Mail },
      { path: '/tasks', label: 'Monday Tasks', icon: CheckSquare },
      { path: '/calendar', label: 'Creative Calendar', icon: CalendarDays },
      { path: '/social', label: 'Social Listener', icon: Ear },
      { path: '/assets', label: 'Asset Library', icon: FolderOpen },
    ]
  },
  {
    label: 'Intelligence',
    items: [
      { path: '/teach', label: 'Teach the Twin', icon: Brain },
      { path: '/alliance', label: 'Data Alliance', icon: Network },
      { path: '/settings', label: 'Settings', icon: Settings },
    ]
  },
];

function SystemPulse() {
  const isHealthy = systemHealth.brain.status === 'operational';
  return (
    <div className="flex items-center gap-2 px-3 py-2">
      <div className={cn("w-2.5 h-2.5 rounded-full pulse-live", isHealthy ? "bg-[oklch(0.72_0.19_155)]" : "bg-[oklch(0.65_0.22_15)]")} />
      <span className="text-xs font-mono text-muted-foreground">{systemHealth.uptime} uptime</span>
    </div>
  );
}

function SignalTicker() {
  const criticalSignals = signals.filter(s => s.severity === 'critical' || s.severity === 'warning');
  return (
    <div className="overflow-hidden h-8 flex items-center">
      <motion.div className="flex gap-8 whitespace-nowrap" animate={{ x: [0, -1500] }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}>
        {[...criticalSignals, ...criticalSignals].map((signal, i) => (
          <span key={i} className="flex items-center gap-2 text-xs">
            <span className={cn("w-1.5 h-1.5 rounded-full", signal.severity === 'critical' ? "bg-[oklch(0.65_0.22_15)]" : "bg-[oklch(0.75_0.18_80)]")} />
            <span className="text-muted-foreground font-mono">
              <span className="text-foreground/80">{signal.brand}</span> — {signal.message}
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function BrandSelector() {
  const { selectedBrandId, selectedBrand, setSelectedBrandId, allBrands } = useBrand();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent/40 hover:bg-accent/60 transition-colors border border-border/30">
        {selectedBrand ? (
          <>
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedBrand.color }} />
            <span className="text-xs font-medium max-w-[120px] truncate">{selectedBrand.name}</span>
          </>
        ) : (
          <>
            <Building2 className="w-3.5 h-3.5 text-[oklch(0.55_0.25_290)]" />
            <span className="text-xs font-medium">All Brands</span>
          </>
        )}
        <ChevronDown className={cn("w-3 h-3 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
            className="absolute top-full mt-1 left-0 w-56 rounded-lg border border-border/50 overflow-hidden z-50"
            style={{ background: 'oklch(0.16 0.025 260)', backdropFilter: 'blur(16px)' }}>
            <button onClick={() => { setSelectedBrandId(null); setOpen(false); }}
              className={cn("w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-accent/30 transition-colors",
                !selectedBrandId && "bg-[oklch(0.55_0.25_290_/_10%)] text-[oklch(0.65_0.20_290)]")}>
              <Building2 className="w-3.5 h-3.5" />
              <span className="font-medium">All Brands</span>
              <span className="text-[9px] font-mono text-muted-foreground ml-auto">{allBrands.length}</span>
            </button>
            <div className="border-t border-border/20" />
            <div className="max-h-64 overflow-y-auto">
              {allBrands.map(brand => (
                <button key={brand.id} onClick={() => { setSelectedBrandId(brand.id); setOpen(false); }}
                  className={cn("w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-accent/30 transition-colors",
                    selectedBrandId === brand.id && "bg-[oklch(0.55_0.25_290_/_10%)] text-[oklch(0.65_0.20_290)]")}>
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: brand.color }} />
                  <span className="font-medium truncate">{brand.name}</span>
                  <span className={cn("w-1.5 h-1.5 rounded-full ml-auto shrink-0",
                    brand.health === 'healthy' ? "bg-[oklch(0.72_0.19_155)]" :
                    brand.health === 'warning' ? "bg-[oklch(0.75_0.18_80)]" : "bg-[oklch(0.65_0.22_15)]")} />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  rightPanel?: React.ReactNode;
}

export default function DashboardLayout({ children, rightPanel }: DashboardLayoutProps) {
  const [location] = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-background">
      {/* Top Bar */}
      <header className="h-12 border-b border-border/50 flex items-center px-4 gap-3 shrink-0"
        style={{ background: 'oklch(0.13 0.025 260 / 80%)', backdropFilter: 'blur(12px)' }}>
        <div className="flex items-center gap-2 shrink-0">
          <Zap className="w-4 h-4 text-[oklch(0.55_0.25_290)]" />
          <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground hidden md:inline">Live Signals</span>
        </div>
        <div className="flex-1 border-l border-r border-border/30 px-4 mx-1">
          <SignalTicker />
        </div>
        <BrandSelector />
        <div className="flex items-center gap-1.5 shrink-0">
          <button className="p-1.5 rounded-md hover:bg-accent transition-colors">
            <Search className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-1.5 rounded-md hover:bg-accent transition-colors relative">
            <Bell className="w-4 h-4 text-muted-foreground" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[oklch(0.65_0.22_15)] rounded-full" />
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <motion.aside className="shrink-0 border-r border-border/50 flex flex-col overflow-hidden"
          style={{ background: 'oklch(0.13 0.025 260)' }}
          animate={{ width: sidebarCollapsed ? 56 : 220 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}>
          {/* Logo */}
          <div className="p-3 flex items-center gap-2.5 border-b border-border/30">
            <img src={LOGO_URL} alt="SIG" className="w-8 h-8 rounded-md object-contain" />
            <AnimatePresence>
              {!sidebarCollapsed && (
                <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="overflow-hidden">
                  <div className="text-sm font-semibold tracking-tight whitespace-nowrap">SIG Command</div>
                  <div className="text-[10px] text-muted-foreground font-mono whitespace-nowrap">Intelligence Hub</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!sidebarCollapsed && <SystemPulse />}

          {/* Navigation */}
          <nav className="flex-1 py-1 px-2 space-y-1 overflow-y-auto scrollbar-hide">
            {navSections.map(section => (
              <div key={section.label}>
                {!sidebarCollapsed && (
                  <span className="text-[9px] font-mono uppercase tracking-[0.15em] text-muted-foreground/40 px-2.5 py-1.5 block">
                    {section.label}
                  </span>
                )}
                <div className="space-y-0.5">
                  {section.items.map(item => {
                    const isActive = location === item.path || (item.path !== '/' && location.startsWith(item.path));
                    return (
                      <Link key={item.path} href={item.path}>
                        <div className={cn(
                          "flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[13px] transition-all duration-150",
                          isActive
                            ? "bg-[oklch(0.55_0.25_290_/_12%)] text-[oklch(0.65_0.20_290)] border border-[oklch(0.55_0.25_290_/_20%)]"
                            : "text-muted-foreground hover:text-foreground hover:bg-accent/50 border border-transparent"
                        )}>
                          <item.icon className={cn("w-4 h-4 shrink-0", isActive && "text-[oklch(0.55_0.25_290)]")} />
                          <AnimatePresence>
                            {!sidebarCollapsed && (
                              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap">
                                {item.label}
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* System Stats */}
          {!sidebarCollapsed && (
            <div className="p-3 border-t border-border/30 space-y-2">
              <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
                <Eye className="w-3 h-3" /><span>{systemHealth.watchers.active}/{systemHealth.watchers.total} Watchers</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
                <Activity className="w-3 h-3" /><span>{systemHealth.doers.active} Agents Active</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
                <Shield className="w-3 h-3" /><span>{systemHealth.brain.decisionsToday} Decisions Today</span>
              </div>
            </div>
          )}

          <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 border-t border-border/30 flex items-center justify-center hover:bg-accent/50 transition-colors">
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4 text-muted-foreground" /> : <ChevronLeft className="w-4 h-4 text-muted-foreground" />}
          </button>
        </motion.aside>

        {/* Main Stage */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="p-6">{children}</div>
        </main>

        {/* Right Panel */}
        {rightPanel && (
          <AnimatePresence>
            {rightPanelOpen && (
              <motion.aside initial={{ width: 0, opacity: 0 }} animate={{ width: 340, opacity: 1 }} exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2 }} className="shrink-0 border-l border-border/50 overflow-y-auto"
                style={{ background: 'oklch(0.13 0.025 260)' }}>
                {rightPanel}
              </motion.aside>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
