import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  AppStateData,
  AdminUser,
  GospelMaterial,
  OutreachReport,
  GalleryPhoto,
  NewsItem,
  Devotional,
  LeaderProfile,
  Testimonial,
  EventItem,
  FAQItem,
} from '../../types';
import { AdminTabType, ToastMessage, ConfirmAction } from './adminTypes';
import { AdminOverview } from './AdminOverview';
import { AdminContentTabs } from './AdminContentTabs';
import { AdminDatabaseTabs } from './AdminDatabaseTabs';
import { fetchAppState, loginAdmin, resetToDefaultSeed } from '../../lib/api';
import { GGMILogo } from '../GGMILogo';
import {
  X,
  Menu,
  Lock,
  LogOut,
  RefreshCw,
  LayoutDashboard,
  MessageSquare,
  Volume2,
  FileText,
  Globe,
  Image as ImageIcon,
  Radio,
  BookOpen,
  Quote,
  Award,
  CalendarCheck,
  HelpCircle,
  Users,
  Tv,
  HeartHandshake,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Info,
  RotateCcw,
  Eye,
  EyeOff,
} from 'lucide-react';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  appState: AppStateData;
  onStateUpdated: (newState: AppStateData) => void;
}

interface NavItem {
  id: AdminTabType;
  label: string;
  shortLabel: string;
  icon: React.FC<{ className?: string }>;
  badge?: number;
  superOnly?: boolean;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const SESSION_STORAGE_KEY = 'ggmi_admin_session';

const CONTENT_TABS = new Set<AdminTabType>([
  'audioVideo',
  'literature',
  'outreach',
  'gallery',
  'news',
  'devotionals',
  'testimonials',
  'leadership',
  'events',
  'faqs',
]);

const DATABASE_TABS = new Set<AdminTabType>([
  'messages',
  'members',
  'conference',
  'virtualLinks',
  'donations',
  'admins',
]);

function escapeCSVValue(value: unknown): string {
  const raw = value === null || value === undefined ? '' : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  isOpen,
  onClose,
  appState,
  onStateUpdated,
}) => {
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AdminUser) : null;
    } catch {
      return null;
    }
  });

  // Login state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Navigation & layout state
  const [activeTab, setActiveTab] = useState<AdminTabType>('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);

  // Feedback & confirmation state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction | null>(null);
  const [confirmBusy, setConfirmBusy] = useState(false);

  // Content editing states shared with AdminContentTabs
  const [editingMaterial, setEditingMaterial] = useState<Partial<GospelMaterial> | null>(null);
  const [editingOutreach, setEditingOutreach] = useState<Partial<OutreachReport> | null>(null);
  const [editingGallery, setEditingGallery] = useState<Partial<GalleryPhoto> | null>(null);
  const [editingNews, setEditingNews] = useState<Partial<NewsItem> | null>(null);
  const [editingDevotional, setEditingDevotional] = useState<Partial<Devotional> | null>(null);
  const [editingLeader, setEditingLeader] = useState<Partial<LeaderProfile> | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<Testimonial> | null>(null);
  const [editingEvent, setEditingEvent] = useState<Partial<EventItem> | null>(null);
  const [editingFAQ, setEditingFAQ] = useState<Partial<FAQItem> | null>(null);

  const showToast = useCallback((type: 'success' | 'error' | 'info', text: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-3), { id, type, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const requestConfirm = useCallback((action: ConfirmAction) => {
    setConfirmAction(action);
  }, []);

  const hasPermission = useCallback(
    (perm: string) => {
      if (!currentUser) return false;
      if (currentUser.role === 'Super Admin') return true;
      if (currentUser.permissions?.includes('all')) return true;
      return currentUser.permissions?.includes(perm) ?? false;
    },
    [currentUser]
  );

  const exportToCSV = useCallback(
    (filename: string, rows: Record<string, unknown>[]) => {
      if (!rows || rows.length === 0) {
        showToast('info', 'No records available to export.');
        return;
      }
      const headers = Array.from(
        rows.reduce((set, row) => {
          Object.keys(row).forEach((k) => set.add(k));
          return set;
        }, new Set<string>())
      );
      const csvLines = [
        headers.map(escapeCSVValue).join(','),
        ...rows.map((row) => headers.map((h) => escapeCSVValue(row[h])).join(',')),
      ];
      const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('success', `Exported ${rows.length} row(s) to CSV.`);
    },
    [showToast]
  );

  const handleSync = useCallback(async () => {
    setSyncing(true);
    try {
      const fresh = await fetchAppState();
      onStateUpdated(fresh);
      showToast('success', 'Dashboard synced with live server.');
    } catch {
      showToast('error', 'Could not sync with server. Check your connection.');
    } finally {
      setSyncing(false);
    }
  }, [onStateUpdated, showToast]);

  const handleSelectTab = useCallback((tab: AdminTabType, openNew?: boolean) => {
    setActiveTab(tab);
    setDrawerOpen(false);
    if (openNew) {
      switch (tab) {
        case 'audioVideo':
          setEditingMaterial({ category: 'Audio Sermon', fileType: 'MP3', language: 'Both' });
          break;
        case 'literature':
          setEditingMaterial({ category: 'Tract', fileType: 'PDF', language: 'Both' });
          break;
        case 'outreach':
          setEditingOutreach({});
          break;
        case 'gallery':
          setEditingGallery({ category: 'Outreach' });
          break;
        case 'news':
          setEditingNews({ category: 'General', isTicker: false });
          break;
        case 'devotionals':
          setEditingDevotional({ date: new Date().toISOString().split('T')[0] });
          break;
        case 'testimonials':
          setEditingTestimonial({ type: 'text', featured: true });
          break;
        case 'leadership':
          setEditingLeader({});
          break;
        case 'events':
          setEditingEvent({ isVirtual: false, registrationOpen: true });
          break;
        case 'faqs':
          setEditingFAQ({ category: 'General' });
          break;
        default:
          break;
      }
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setLoginError('Please enter both username and password.');
      return;
    }
    setLoggingIn(true);
    setLoginError('');
    try {
      const res = await loginAdmin(username.trim(), password);
      if (res.success && res.user) {
        setCurrentUser(res.user);
        try {
          sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(res.user));
        } catch {
          // Ignore storage quota errors
        }
        setPassword('');
        showToast('success', `Signed in as ${res.user.username}.`);
      } else {
        setLoginError('Invalid administrator credentials.');
      }
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Unable to sign in right now.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setDrawerOpen(false);
    setActiveTab('dashboard');
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetSeed = () => {
    requestConfirm({
      title: 'Reset to Default Seed Data?',
      message:
        'This restores the default sample records on the server and cannot be undone. Export any important CSV databases first.',
      confirmLabel: 'Reset Data',
      onConfirm: async () => {
        try {
          const fresh = await resetToDefaultSeed();
          if (fresh) {
            onStateUpdated(fresh);
            showToast('success', 'Default ministry data restored.');
          }
        } catch {
          showToast('error', 'Failed to reset seed data.');
        }
      },
    });
  };

  // Lock body scroll while modal is open & handle Escape key
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (confirmAction && !confirmBusy) {
        setConfirmAction(null);
      } else if (drawerOpen) {
        setDrawerOpen(false);
      } else {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, confirmAction, confirmBusy, drawerOpen, onClose]);

  const unreadMessagesCount = useMemo(
    () => (appState.contactMessages || []).filter((m) => m.status === 'Unread').length,
    [appState.contactMessages]
  );

  const navGroups: NavGroup[] = useMemo(
    () => [
      {
        title: 'Overview & Inbox',
        items: [
          { id: 'dashboard', label: 'Dashboard Overview', shortLabel: 'Overview', icon: LayoutDashboard },
          {
            id: 'messages',
            label: 'Contact Messages',
            shortLabel: 'Inbox',
            icon: MessageSquare,
            badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined,
          },
        ],
      },
      {
        title: 'Content & Media',
        items: [
          { id: 'news', label: 'News, Ticker & Adverts', shortLabel: 'News', icon: Radio },
          { id: 'devotionals', label: 'Daily Devotionals', shortLabel: 'Devotionals', icon: BookOpen },
          { id: 'audioVideo', label: 'Audio & Video Sermons', shortLabel: 'Audio/Video', icon: Volume2 },
          { id: 'literature', label: 'Books, Tracts & PDFs', shortLabel: 'Literature', icon: FileText },
          { id: 'outreach', label: 'Outreach Reports', shortLabel: 'Outreach', icon: Globe },
          { id: 'gallery', label: 'Photo Gallery', shortLabel: 'Gallery', icon: ImageIcon },
          { id: 'testimonials', label: 'Testimonials', shortLabel: 'Testimonies', icon: Quote },
          { id: 'leadership', label: 'Leadership Profiles', shortLabel: 'Leaders', icon: Award },
          { id: 'events', label: 'Events Schedule', shortLabel: 'Events', icon: CalendarCheck },
          { id: 'faqs', label: 'FAQs', shortLabel: 'FAQs', icon: HelpCircle },
        ],
      },
      {
        title: 'Databases & System',
        items: [
          { id: 'members', label: 'Members Registry', shortLabel: 'Members', icon: Users },
          { id: 'conference', label: 'Conference Regs', shortLabel: 'Conference', icon: CalendarCheck },
          { id: 'donations', label: 'Donations Ledger', shortLabel: 'Donations', icon: HeartHandshake },
          { id: 'virtualLinks', label: 'Live Stream Links', shortLabel: 'Live Links', icon: Tv },
          { id: 'admins', label: 'Admin Accounts', shortLabel: 'Admins', icon: ShieldCheck, superOnly: true },
        ],
      },
    ],
    [unreadMessagesCount]
  );

  const allNavItems = useMemo(
    () =>
      navGroups
        .flatMap((g) => g.items)
        .filter((item) => !item.superOnly || hasPermission('manage_admins')),
    [navGroups, hasPermission]
  );

  const activeNavMeta = useMemo(
    () => allNavItems.find((i) => i.id === activeTab) || allNavItems[0],
    [allNavItems, activeTab]
  );

  if (!isOpen) return null;

  // Unauthenticated Login View
  if (!currentUser) {
    return (
      <div
        className="fixed inset-0 z-50 bg-[#1F1E1A]/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label="GGMI Admin Portal Sign In"
      >
        <div className="w-full sm:max-w-md bg-[#F8F5F2] rounded-t-3xl sm:rounded-3xl border border-[#E6E2DE] shadow-2xl overflow-hidden max-h-[94dvh] flex flex-col pb-safe">
          <div className="bg-[#2A2925] text-white px-5 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#5A5A40] flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4 text-[#F8F5F2]" />
              </div>
              <div className="min-w-0">
                <h2 className="font-serif text-base font-bold leading-tight truncate">
                  Admin Portal
                </h2>
                <p className="text-[11px] text-stone-300 truncate">
                  Global Gospel Missions Initiative
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Admin Portal"
              className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-stone-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleLogin} className="p-5 sm:p-7 space-y-4 overflow-y-auto overscroll-contain">
            <div className="flex justify-center pb-1">
              <GGMILogo size="sm" variant="dark" />
            </div>

            {loginError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-bold text-[#2D2D2D] mb-1.5"
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E2DE] text-sm text-[#2D2D2D] focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/40 focus:border-[#5A5A40]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold text-[#2D2D2D] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full min-h-[44px] pl-3.5 pr-12 py-2.5 rounded-xl bg-white border border-[#E6E2DE] text-sm text-[#2D2D2D] focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/40 focus:border-[#5A5A40]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#6B635B] hover:text-[#2D2D2D]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full min-h-[48px] rounded-xl bg-[#5A5A40] hover:bg-[#484833] disabled:opacity-60 text-white text-sm font-bold transition-colors flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 text-[#D4C3A3]" />
              <span>{loggingIn ? 'Signing in...' : 'Sign In to Dashboard'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[44px] rounded-xl bg-white hover:bg-[#EFEBE6] border border-[#E6E2DE] text-[#2D2D2D] text-xs font-bold transition-colors"
            >
              Return to Website
            </button>
          </form>
        </div>
      </div>
    );
  }

  const renderSidebarNav = () => (
    <div className="flex flex-col h-full bg-[#2A2925] text-stone-200">
      <div className="px-4 py-4 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
        <div className="min-w-0">
          <p className="font-serif text-base font-bold text-white leading-tight truncate">
            GGMI Admin
          </p>
          <p className="text-[11px] text-[#D4C3A3] truncate">
            {currentUser.username} · {currentUser.role}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close navigation menu"
          className="lg:hidden min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-stone-300 hover:text-white hover:bg-white/10 shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav
        aria-label="Admin sections"
        className="flex-1 overflow-y-auto overscroll-contain px-3 py-3 space-y-5"
      >
        {navGroups.map((group) => {
          const visibleItems = group.items.filter(
            (item) => !item.superOnly || hasPermission('manage_admins')
          );
          if (visibleItems.length === 0) return null;
          return (
            <div key={group.title}>
              <p className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                {group.title}
              </p>
              <div className="space-y-1">
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectTab(item.id)}
                      className={`w-full min-h-[42px] px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center justify-between gap-2 transition-colors ${
                        isActive
                          ? 'bg-[#5A5A40] text-white shadow-sm'
                          : 'text-stone-300 hover:bg-white/8 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-[#E5D3B3]' : 'text-stone-400'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge !== undefined && (
                        <span className="px-1.5 py-0.5 rounded-md bg-[#A68B67] text-white text-[10px] font-bold tabular-nums shrink-0">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-2 shrink-0 pb-safe">
        {currentUser.role === 'Super Admin' && (
          <button
            type="button"
            onClick={handleResetSeed}
            className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-stone-300 hover:text-white text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#D4C3A3] shrink-0" />
            <span className="truncate">Reset Default Data</span>
          </button>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-200 text-xs font-bold flex items-center gap-2 transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1F1E1A]/75 backdrop-blur-sm flex items-stretch sm:items-center justify-center sm:p-3 lg:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="GGMI Administration Portal"
    >
      <div className="relative w-full h-full sm:h-[94vh] sm:max-w-[96vw] xl:max-w-7xl bg-[#F8F5F2] rounded-none sm:rounded-2xl shadow-2xl border-0 sm:border border-[#E6E2DE] flex overflow-hidden">
        {/* Desktop Persistent Sidebar */}
        <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-white/10">
          {renderSidebarNav()}
        </aside>

        {/* Mobile Slide-Over Drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-40 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/55 backdrop-blur-[1px]"
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <aside className="relative z-50 w-72 max-w-[85vw] h-full shadow-2xl">
              {renderSidebarNav()}
            </aside>
          </div>
        )}

        {/* Main Content Column */}
        <div className="flex-1 min-w-0 flex flex-col bg-[#F8F5F2]">
          {/* Sticky Top Bar */}
          <header className="shrink-0 bg-white border-b border-[#E6E2DE] px-2.5 sm:px-5 min-h-14 sm:min-h-16 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open admin navigation"
                className="lg:hidden min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-[#2D2D2D] hover:bg-[#F3EFEA] shrink-0"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="font-serif text-sm sm:text-lg font-bold text-[#2A2925] truncate leading-tight">
                  {activeNavMeta?.label || 'Dashboard Overview'}
                </h1>
                <p className="hidden sm:block text-[11px] text-[#6B635B] truncate">
                  Manage ministry records, devotionals, media & announcements
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F3EFEA] border border-[#E6E2DE] text-[11px] font-semibold text-[#5A5A40] whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                {currentUser.role}
              </span>

              <button
                type="button"
                onClick={handleSync}
                disabled={syncing}
                aria-label="Sync with server"
                className="min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#F3EFEA] hover:bg-[#E9E3DC] border border-[#E6E2DE] text-[#2D2D2D] text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-[#5A5A40] ${syncing ? 'animate-spin' : ''}`} />
                <span className="hidden xs:inline">{syncing ? 'Syncing' : 'Sync'}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Admin Portal"
                className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-[#6B635B] hover:text-[#2D2D2D] hover:bg-[#F3EFEA] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Compact Mobile/Tablet Horizontal Quick-Tab Strip */}
          <div className="lg:hidden shrink-0 bg-[#EFEBE6] border-b border-[#E6E2DE] px-2.5 py-2 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-1.5 w-max">
              {allNavItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTab(item.id)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                      isActive
                        ? 'bg-[#5A5A40] text-white shadow-xs'
                        : 'bg-white text-[#2D2D2D] border border-[#E6E2DE] hover:bg-[#F8F5F2]'
                    }`}
                  >
                    <span>{item.shortLabel}</span>
                    {item.badge !== undefined && (
                      <span
                        className={`px-1.5 py-0.2 rounded text-[10px] font-bold tabular-nums ${
                          isActive ? 'bg-white/20 text-white' : 'bg-[#A68B67] text-white'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Body */}
          <main className="flex-1 overflow-y-auto overscroll-contain p-3.5 sm:p-5 lg:p-6 pb-safe">
            {activeTab === 'dashboard' && (
              <AdminOverview appState={appState} onSelectTab={handleSelectTab} />
            )}

            {CONTENT_TABS.has(activeTab) && (
              <AdminContentTabs
                activeTab={activeTab}
                appState={appState}
                hasPermission={hasPermission}
                onStateUpdated={onStateUpdated}
                showToast={showToast}
                requestConfirm={requestConfirm}
                editingMaterial={editingMaterial}
                setEditingMaterial={setEditingMaterial}
                editingOutreach={editingOutreach}
                setEditingOutreach={setEditingOutreach}
                editingGallery={editingGallery}
                setEditingGallery={setEditingGallery}
                editingNews={editingNews}
                setEditingNews={setEditingNews}
                editingDevotional={editingDevotional}
                setEditingDevotional={setEditingDevotional}
                editingLeader={editingLeader}
                setEditingLeader={setEditingLeader}
                editingTestimonial={editingTestimonial}
                setEditingTestimonial={setEditingTestimonial}
                editingEvent={editingEvent}
                setEditingEvent={setEditingEvent}
                editingFAQ={editingFAQ}
                setEditingFAQ={setEditingFAQ}
              />
            )}

            {DATABASE_TABS.has(activeTab) && (
              <AdminDatabaseTabs
                activeTab={activeTab}
                appState={appState}
                currentUser={currentUser}
                hasPermission={hasPermission}
                onStateUpdated={onStateUpdated}
                showToast={showToast}
                requestConfirm={requestConfirm}
                exportToCSV={exportToCSV}
              />
            )}
          </main>
        </div>

        {/* In-Portal Toast Stack */}
        {toasts.length > 0 && (
          <div
            aria-live="polite"
            className="fixed bottom-4 left-3 right-3 sm:left-auto sm:right-6 sm:w-80 z-[60] flex flex-col gap-2 pointer-events-none"
          >
            {toasts.map((toast) => (
              <div
                key={toast.id}
                className={`pointer-events-auto flex items-start gap-2.5 p-3 rounded-xl shadow-lg border text-xs font-semibold ${
                  toast.type === 'success'
                    ? 'bg-emerald-950 text-emerald-50 border-emerald-800'
                    : toast.type === 'error'
                      ? 'bg-red-950 text-red-50 border-red-800'
                      : 'bg-[#2A2925] text-stone-100 border-stone-700'
                }`}
              >
                {toast.type === 'success' && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                )}
                {toast.type === 'error' && (
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                )}
                {toast.type === 'info' && (
                  <Info className="w-4 h-4 text-[#D4C3A3] shrink-0 mt-0.5" />
                )}
                <span className="flex-1 leading-snug">{toast.text}</span>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  aria-label="Dismiss notification"
                  className="text-current/70 hover:text-current p-0.5 shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Accessible Confirmation Dialog */}
        {confirmAction && (
          <div
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-[1px] flex items-end sm:items-center justify-center p-0 sm:p-4"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="admin-confirm-title"
            aria-describedby="admin-confirm-desc"
          >
            <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl border border-[#E6E2DE] shadow-2xl p-5 sm:p-6 space-y-4 pb-safe">
              <div className="space-y-1.5">
                <h2
                  id="admin-confirm-title"
                  className="font-serif text-lg font-bold text-[#2A2925]"
                >
                  {confirmAction.title}
                </h2>
                <p id="admin-confirm-desc" className="text-sm text-[#5C564F] leading-relaxed">
                  {confirmAction.message}
                </p>
              </div>
              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={confirmBusy}
                  onClick={() => setConfirmAction(null)}
                  className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-[#F3EFEA] hover:bg-[#E9E3DC] text-[#2D2D2D] text-xs font-bold transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={confirmBusy}
                  onClick={async () => {
                    setConfirmBusy(true);
                    try {
                      await confirmAction.onConfirm();
                    } finally {
                      setConfirmBusy(false);
                      setConfirmAction(null);
                    }
                  }}
                  className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors disabled:opacity-50"
                >
                  {confirmBusy ? 'Working...' : confirmAction.confirmLabel || 'Confirm'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
