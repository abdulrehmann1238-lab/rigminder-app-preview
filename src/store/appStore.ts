import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { addDays, format } from 'date-fns';
import type {
  CalendarConnection,
  CalendarProviderId,
  Equipment,
  NotificationItem,
  ServiceProvider,
  ServiceRecord,
  ServiceSchedule,
  SubscriptionTier,
  UserSettings,
} from '../types';
import {
  SEED_CALENDAR_CONNECTIONS,
  SEED_EQUIPMENT,
  SEED_HISTORY,
  SEED_NOTIFICATIONS,
  SEED_PROVIDERS,
  SEED_SCHEDULES,
  SEED_SETTINGS,
  SUBSCRIPTION_PLANS,
} from '../data/seedData';
import {
  advanceScheduleAfterCompletion,
  DEMO_TODAY,
  parseDateSafe,
} from '../utils/scheduleCalculations';

export interface ToastMessage {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'warning';
}

interface AppState {
  equipment: Equipment[];
  schedules: ServiceSchedule[];
  history: ServiceRecord[];
  providers: ServiceProvider[];
  notifications: NotificationItem[];
  calendarConnections: CalendarConnection[];
  settings: UserSettings;
  subscriptionTier: SubscriptionTier;
  subscriptionCancelled: boolean;
  toasts: ToastMessage[];

  // Toast actions
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;

  // Equipment actions
  addEquipment: (item: Equipment, initialSchedules?: ServiceSchedule[]) => boolean;
  bulkAddEquipment: (items: Equipment[], schedules: ServiceSchedule[]) => boolean;
  updateEquipment: (id: string, patch: Partial<Equipment>) => void;
  deleteEquipment: (id: string) => void;

  // Schedule actions
  addSchedule: (schedule: ServiceSchedule) => void;
  updateSchedule: (id: string, patch: Partial<ServiceSchedule>) => void;
  deleteSchedule: (id: string) => void;
  snoozeScheduleOneDay: (id: string) => void;
  rescheduleService: (id: string, newDate: string, newTime?: string) => void;
  completeService: (params: {
    scheduleId?: string;
    equipmentId: string;
    task: string;
    completedDate: string;
    technician: string;
    notes?: string;
  }) => void;

  // History actions
  updateHistoryRecord: (id: string, patch: Partial<ServiceRecord>) => void;

  // Notification actions
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Calendar actions
  toggleCalendarConnection: (provider: CalendarProviderId, connect: boolean) => void;
  toggleCalendarSync: (provider: CalendarProviderId) => void;

  // Settings & Subscription
  updateSettings: (patch: Partial<UserSettings>) => void;
  updateProfile: (patch: Partial<UserSettings['profile']>) => void;
  setSubscriptionTier: (tier: SubscriptionTier) => void;
  cancelSubscription: () => void;
  restorePurchases: () => void;

  // Demo reset
  resetDemoData: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      equipment: SEED_EQUIPMENT,
      schedules: SEED_SCHEDULES,
      history: SEED_HISTORY,
      providers: SEED_PROVIDERS,
      notifications: SEED_NOTIFICATIONS,
      calendarConnections: SEED_CALENDAR_CONNECTIONS,
      settings: SEED_SETTINGS,
      subscriptionTier: 'pro',
      subscriptionCancelled: false,
      toasts: [],

      addToast: (message, type = 'success') => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        set((s) => ({ toasts: [...s.toasts, { id, message, type }] }));
        setTimeout(() => {
          get().removeToast(id);
        }, 3500);
      },

      removeToast: (id) =>
        set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

      addEquipment: (item, initialSchedules = []) => {
        const state = get();
        const limit = SUBSCRIPTION_PLANS[state.subscriptionTier].limit;
        if (state.equipment.length >= limit) {
          return false;
        }
        set((s) => ({
          equipment: [item, ...s.equipment],
          schedules: [...initialSchedules, ...s.schedules],
        }));
        return true;
      },

      bulkAddEquipment: (items, newSchedules) => {
        const state = get();
        const limit = SUBSCRIPTION_PLANS[state.subscriptionTier].limit;
        if (state.equipment.length + items.length > limit) {
          return false;
        }
        set((s) => ({
          equipment: [...items, ...s.equipment],
          schedules: [...newSchedules, ...s.schedules],
        }));
        return true;
      },

      updateEquipment: (id, patch) =>
        set((s) => ({
          equipment: s.equipment.map((eq) => (eq.id === id ? { ...eq, ...patch } : eq)),
        })),

      deleteEquipment: (id) =>
        set((s) => ({
          equipment: s.equipment.filter((eq) => eq.id !== id),
          schedules: s.schedules.filter((sch) => sch.equipmentId !== id),
          history: s.history.filter((h) => h.equipmentId !== id),
        })),

      addSchedule: (schedule) =>
        set((s) => ({ schedules: [...s.schedules, schedule] })),

      updateSchedule: (id, patch) =>
        set((s) => ({
          schedules: s.schedules.map((sch) => (sch.id === id ? { ...sch, ...patch } : sch)),
        })),

      deleteSchedule: (id) =>
        set((s) => ({
          schedules: s.schedules.filter((sch) => sch.id !== id),
        })),

      snoozeScheduleOneDay: (id) => {
        const sch = get().schedules.find((s) => s.id === id);
        if (!sch) return;
        const nextDate = format(addDays(parseDateSafe(sch.nextDueDate), 1), 'yyyy-MM-dd');
        set((s) => ({
          schedules: s.schedules.map((item) =>
            item.id === id ? { ...item, nextDueDate: nextDate, snoozedUntil: nextDate } : item
          ),
        }));
        get().addToast('Reminder snoozed by 1 day', 'info');
      },

      rescheduleService: (id, newDate, newTime) => {
        set((s) => ({
          schedules: s.schedules.map((item) =>
            item.id === id
              ? {
                  ...item,
                  nextDueDate: newDate,
                  reminderTime: newTime !== undefined ? newTime : item.reminderTime,
                  // Keep same externalEventId to simulate duplicate prevention
                  externalEventId: item.externalEventId || `ext-${item.id}`,
                }
              : item
          ),
        }));
        get().addToast('Service rescheduled and calendar event updated', 'success');
      },

      completeService: ({ scheduleId, equipmentId, task, completedDate, technician, notes }) => {
        const eq = get().equipment.find((e) => e.id === equipmentId);
        const sch = scheduleId ? get().schedules.find((s) => s.id === scheduleId) : undefined;
        let nextServiceDate: string | undefined;

        if (sch) {
          const updatedSch = advanceScheduleAfterCompletion(sch, completedDate);
          nextServiceDate = updatedSch.nextDueDate;
          set((s) => ({
            schedules: s.schedules.map((item) => (item.id === sch.id ? updatedSch : item)),
          }));
        }

        const newRecord: ServiceRecord = {
          id: `hist-${Date.now()}`,
          equipmentId,
          scheduleId,
          equipmentName: eq?.name || 'Equipment',
          task,
          completedDate,
          technician,
          notes,
          nextServiceDate,
        };

        set((s) => ({
          history: [newRecord, ...s.history],
        }));

        get().addToast(`Completed "${task}" — next service calculated`, 'success');
      },

      updateHistoryRecord: (id, patch) =>
        set((s) => ({
          history: s.history.map((h) => (h.id === id ? { ...h, ...patch } : h)),
        })),

      markNotificationRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),

      markAllNotificationsRead: () =>
        set((s) => ({
          notifications: s.notifications.map((n) => ({ ...n, read: true })),
        })),

      toggleCalendarConnection: (provider, connect) => {
        set((s) => ({
          calendarConnections: s.calendarConnections.map((c) =>
            c.provider === provider
              ? {
                  ...c,
                  connected: connect,
                  syncEnabled: connect,
                  lastSynced: connect ? `${DEMO_TODAY} 09:00 AM` : undefined,
                }
              : c
          ),
        }));
        get().addToast(
          connect ? `Connected to ${provider} calendar (demo)` : `Disconnected ${provider} calendar`,
          'info'
        );
      },

      toggleCalendarSync: (provider) =>
        set((s) => ({
          calendarConnections: s.calendarConnections.map((c) =>
            c.provider === provider ? { ...c, syncEnabled: !c.syncEnabled } : c
          ),
        })),

      updateSettings: (patch) => {
        set((s) => ({ settings: { ...s.settings, ...patch } }));
        get().addToast('Preferences saved', 'success');
      },

      updateProfile: (patch) => {
        set((s) => ({
          settings: {
            ...s.settings,
            profile: { ...s.settings.profile, ...patch },
          },
        }));
        get().addToast('Profile updated', 'success');
      },

      setSubscriptionTier: (tier) => {
        set({ subscriptionTier: tier, subscriptionCancelled: false });
        get().addToast(`Switched to ${SUBSCRIPTION_PLANS[tier].name} plan (demo)`, 'success');
      },

      cancelSubscription: () => {
        set({ subscriptionCancelled: true });
        get().addToast('Subscription cancelled (demo)', 'info');
      },

      restorePurchases: () => {
        set({ subscriptionCancelled: false });
        get().addToast('Purchases restored (demo)', 'success');
      },

      resetDemoData: () => {
        set({
          equipment: SEED_EQUIPMENT,
          schedules: SEED_SCHEDULES,
          history: SEED_HISTORY,
          providers: SEED_PROVIDERS,
          notifications: SEED_NOTIFICATIONS,
          calendarConnections: SEED_CALENDAR_CONNECTIONS,
          settings: SEED_SETTINGS,
          subscriptionTier: 'pro',
          subscriptionCancelled: false,
        });
        get().addToast('Demo data reset to defaults', 'info');
      },
    }),
    {
      name: 'rigminder-demo-storage-v1',
      partialize: (state) => ({
        equipment: state.equipment,
        schedules: state.schedules,
        history: state.history,
        providers: state.providers,
        notifications: state.notifications,
        calendarConnections: state.calendarConnections,
        settings: state.settings,
        subscriptionTier: state.subscriptionTier,
        subscriptionCancelled: state.subscriptionCancelled,
      }),
    }
  )
);
