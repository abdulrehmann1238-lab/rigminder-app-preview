export type ScheduleMethod =
  | 'recurring_time'
  | 'distance'
  | 'operating_hours'
  | 'usage_count'
  | 'volume'
  | 'fixed_date';

export type TimeUnit = 'days' | 'weeks' | 'months' | 'years';
export type DistanceUnit = 'km' | 'miles';

export interface ServiceSchedule {
  id: string;
  equipmentId: string;
  task: string;
  method: ScheduleMethod;
  // Recurring time
  intervalValue?: number;
  intervalUnit?: TimeUnit;
  // Usage-based (distance, operating_hours, usage_count, volume)
  remainingUsage?: number;
  dailyUsage?: number;
  usageUnitLabel?: string; // 'km', 'miles', 'hours', 'uses', 'litres'
  // Combined rule: optional secondary recurring time
  hasCombinedTimeRule?: boolean;
  combinedIntervalValue?: number;
  combinedIntervalUnit?: TimeUnit;
  // Dates & timing
  startDate: string; // ISO YYYY-MM-DD
  nextDueDate: string; // ISO YYYY-MM-DD
  reminderTime?: string; // e.g. '09:00' or '11:00 AM'
  snoozedUntil?: string;
  lastCompletedDate?: string;
  externalEventId?: string; // For one-way calendar sync duplicate prevention
}

export interface ServiceRecord {
  id: string;
  equipmentId: string;
  scheduleId?: string;
  equipmentName: string;
  task: string;
  completedDate: string; // ISO YYYY-MM-DD
  technician: string;
  notes?: string;
  nextServiceDate?: string;
}

export interface ServiceProvider {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  whatsapp?: string;
}

export type EquipmentStatus = 'overdue' | 'due_soon' | 'up_to_date';

export interface Equipment {
  id: string;
  name: string;
  type: string;
  category: string;
  brand: string;
  model: string;
  location: string;
  image: string;
  notes?: string;
  warranty?: string;
  providerId?: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  equipmentId?: string;
  scheduleId?: string;
  severity: 'overdue' | 'today' | 'upcoming' | 'info';
}

export type CalendarProviderId = 'google' | 'apple' | 'outlook';

export interface CalendarConnection {
  provider: CalendarProviderId;
  name: string;
  connected: boolean;
  syncEnabled: boolean;
  syncCategories: string[];
  lastSynced?: string;
}

export type SubscriptionTier = 'plus' | 'pro' | 'ultra';

export interface UserProfile {
  name: string;
  initials: string;
  email: string;
  phone: string;
}

export interface UserSettings {
  profile: UserProfile;
  pushNotifications: boolean;
  emailReminders: boolean;
  reminderTiming: 'on_due_date' | '1_day_before' | '3_days_before' | '7_days_before';
  defaultReminderTime: string;
  language: string;
  distanceUnit: DistanceUnit;
}
