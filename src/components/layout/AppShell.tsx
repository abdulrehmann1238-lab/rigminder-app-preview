import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Wrench,
  Package,
  PlusCircle,
  Calendar,
  Settings,
  Bell,
  HelpCircle,
  CheckCheck,
  ExternalLink,
} from 'lucide-react';
import { RigMinderLogo } from '../common/Logo';
import { useAppStore } from '../../store/appStore';
import { SUBSCRIPTION_PLANS } from '../../data/seedData';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';

const NAV_ITEMS = [
  { to: '/app/services', label: 'Services', icon: Wrench },
  { to: '/app/equipment', label: 'Equipment', icon: Package },
  { to: '/app/add', label: 'Add Equipment', shortLabel: 'Add', icon: PlusCircle },
  { to: '/app/calendar', label: 'Calendar', icon: Calendar },
  { to: '/app/settings', label: 'Settings', icon: Settings },
];

export const AppShell: React.FC = () => {
  const navigate = useNavigate();
  const { settings, subscriptionTier, notifications, markNotificationRead, markAllNotificationsRead } =
    useAppStore();
  const [notifOpen, setNotifOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-[#F5F6F4] text-[#202C34] flex flex-col md:flex-row">
      {/* Desktop / Tablet Sidebar */}
      <aside className="hidden md:flex md:w-64 lg:w-68 bg-white border-r border-[#E5E9E9] flex-col justify-between shrink-0 sticky top-0 h-screen">
        <div className="p-5">
          <div className="flex items-center justify-between">
            <Link to="/" title="Back to landing page">
              <RigMinderLogo size="md" />
            </Link>
          </div>

          <nav className="mt-8 space-y-1.5" aria-label="Application navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E3EEF3] text-[#172B38] font-semibold'
                        : 'text-[#73818A] hover:text-[#172B38] hover:bg-[#F5F6F4]'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile & Plan */}
        <div className="p-4 border-t border-[#E5E9E9] space-y-3">
          <Link
            to="/app/subscription"
            className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F5F6F4] hover:bg-[#E3EEF3]/60 transition-colors"
          >
            <span className="text-xs font-medium text-[#73818A]">Current plan</span>
            <Badge variant="info">{SUBSCRIPTION_PLANS[subscriptionTier].name}</Badge>
          </Link>

          <div className="flex items-center justify-between px-2 py-1">
            <Link to="/app/settings" className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#172B38] text-white text-xs font-bold flex items-center justify-center shrink-0">
                {settings.profile.initials}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#172B38] truncate">
                  {settings.profile.name}
                </p>
                <p className="text-[11px] text-[#73818A] truncate">Demo workspace</p>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              aria-label="Help and support"
              title="Help & demo guide"
              className="p-2 rounded-xl text-[#73818A] hover:text-[#172B38] hover:bg-[#EEF2F3]"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-[#F5F6F4]/90 backdrop-blur-md border-b border-[#E5E9E9] px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 md:hidden">
            <Link to="/">
              <RigMinderLogo size="sm" />
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs text-[#73818A]">
            <Link to="/" className="hover:text-[#172B38] inline-flex items-center gap-1">
              Public site <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          <div className="flex items-center gap-2.5 relative">
            <button
              type="button"
              onClick={() => setNotifOpen(!notifOpen)}
              aria-label="Open notifications"
              className="relative p-2.5 rounded-xl bg-white border border-[#E5E9E9] text-[#172B38] hover:bg-[#EEF2F3] transition-colors min-w-[42px] min-h-[42px] flex items-center justify-center"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#B75B57] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <Link
              to="/app/settings"
              className="md:hidden w-9 h-9 rounded-full bg-[#172B38] text-white text-xs font-bold flex items-center justify-center"
              aria-label="Profile settings"
            >
              {settings.profile.initials}
            </Link>

            {/* Notification Centre Dropdown */}
            {notifOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setNotifOpen(false)}
                />
                <div className="absolute right-0 top-12 z-50 w-80 sm:w-96 bg-white rounded-2xl border border-[#E5E9E9] shadow-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#E5E9E9] flex items-center justify-between">
                    <span className="font-display font-bold text-sm text-[#172B38]">
                      Notifications
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="text-xs font-medium text-[#426F87] hover:underline inline-flex items-center gap-1"
                      >
                        <CheckCheck className="w-3.5 h-3.5" /> Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-[#E5E9E9]">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          markNotificationRead(n.id);
                          setNotifOpen(false);
                          navigate('/app/services');
                        }}
                        className={`w-full text-left px-4 py-3 hover:bg-[#F5F6F4] transition-colors flex items-start gap-3 ${
                          !n.read ? 'bg-[#E3EEF3]/30' : ''
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                            n.severity === 'overdue'
                              ? 'bg-[#B75B57]'
                              : n.severity === 'today'
                              ? 'bg-[#B77D32]'
                              : 'bg-[#426F87]'
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#172B38]">{n.title}</p>
                          <p className="text-xs text-[#73818A] mt-0.5">{n.message}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </header>

        {/* Page Outlet */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Fixed 5-Button Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E5E9E9] pb-safe"
      >
        <div className="grid grid-cols-5 h-16">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isAdd = item.to === '/app/add';
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#426F87] font-semibold'
                      : 'text-[#73818A] hover:text-[#172B38]'
                  }`
                }
              >
                <Icon className={isAdd ? 'w-6 h-6 text-[#426F87]' : 'w-5 h-5'} />
                <span>{item.shortLabel || item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Help Modal */}
      <Modal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="RigMinder Interactive Demo"
        subtitle="Simulated frontend product demonstration"
      >
        <div className="space-y-3 text-sm text-[#202C34]">
          <p>
            This prototype demonstrates the complete RigMinder iOS + Android product experience. All
            AI recognition, calendar synchronization, and billing operations are simulated locally
            in your browser.
          </p>
          <p className="text-xs text-[#73818A]">
            Changes you make are saved automatically to LocalStorage. You can reset the demo data at
            any time from Settings.
          </p>
        </div>
      </Modal>
    </div>
  );
};
