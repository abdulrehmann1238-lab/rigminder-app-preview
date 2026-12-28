import {
  addDays,
  addMonths,
  addWeeks,
  addYears,
  differenceInCalendarDays,
  format,
  isValid,
  parseISO,
} from 'date-fns';
import type { ServiceSchedule, TimeUnit } from '../types';

export const DEMO_TODAY = '2027-01-10';

export function parseDateSafe(iso: string | undefined): Date {
  if (!iso) return parseISO(DEMO_TODAY);
  const d = parseISO(iso);
  return isValid(d) ? d : parseISO(DEMO_TODAY);
}

export function formatDisplayDate(iso: string | undefined): string {
  if (!iso) return '—';
  const d = parseDateSafe(iso);
  return format(d, 'd MMMM yyyy');
}

export function formatShortDate(iso: string | undefined): string {
  if (!iso) return '—';
  const d = parseDateSafe(iso);
  return format(d, 'd MMM yyyy');
}

export function addTimeInterval(startDateIso: string, value: number, unit: TimeUnit): string {
  const base = parseDateSafe(startDateIso);
  const safeVal = Math.max(1, Math.round(value || 1));
  let result: Date;
  switch (unit) {
    case 'days':
      result = addDays(base, safeVal);
      break;
    case 'weeks':
      result = addWeeks(base, safeVal);
      break;
    case 'months':
      result = addMonths(base, safeVal);
      break;
    case 'years':
      result = addYears(base, safeVal);
      break;
    default:
      result = addMonths(base, safeVal);
  }
  return format(result, 'yyyy-MM-dd');
}

export function calculateUsageEstimatedDays(
  remainingUsage?: number,
  dailyUsage?: number
): number | null {
  if (
    remainingUsage === undefined ||
    dailyUsage === undefined ||
    !Number.isFinite(remainingUsage) ||
    !Number.isFinite(dailyUsage) ||
    remainingUsage <= 0 ||
    dailyUsage <= 0
  ) {
    return null;
  }
  return Math.max(1, Math.ceil(remainingUsage / dailyUsage));
}

export function calculateNextDueDate(schedule: Partial<ServiceSchedule>): string {
  const start = schedule.startDate || DEMO_TODAY;

  if (schedule.method === 'fixed_date') {
    return schedule.nextDueDate || start;
  }

  if (schedule.method === 'recurring_time') {
    return addTimeInterval(start, schedule.intervalValue || 3, schedule.intervalUnit || 'months');
  }

  // Usage-based methods: distance, operating_hours, usage_count, volume
  const estDays = calculateUsageEstimatedDays(schedule.remainingUsage, schedule.dailyUsage);
  const usageDate = estDays !== null ? format(addDays(parseDateSafe(start), estDays), 'yyyy-MM-dd') : null;

  if (schedule.hasCombinedTimeRule && schedule.combinedIntervalValue && schedule.combinedIntervalUnit) {
    const timeDate = addTimeInterval(start, schedule.combinedIntervalValue, schedule.combinedIntervalUnit);
    if (!usageDate) return timeDate;
    return usageDate < timeDate ? usageDate : timeDate;
  }

  return usageDate || addTimeInterval(start, 3, 'months');
}

export function getDaysDeltaFromDemoToday(dueDateIso: string): number {
  return differenceInCalendarDays(parseDateSafe(dueDateIso), parseDateSafe(DEMO_TODAY));
}

export function getDueStatusGroup(dueDateIso: string): 'overdue' | 'today' | 'this_week' | 'upcoming' {
  const delta = getDaysDeltaFromDemoToday(dueDateIso);
  if (delta < 0) return 'overdue';
  if (delta === 0) return 'today';
  if (delta <= 7) return 'this_week';
  return 'upcoming';
}

export function getHumanDueLabel(dueDateIso: string): string {
  const delta = getDaysDeltaFromDemoToday(dueDateIso);
  if (delta < -1) return `${Math.abs(delta)} days late`;
  if (delta === -1) return '1 day late';
  if (delta === 0) return 'Today';
  if (delta === 1) return 'Tomorrow';
  if (delta <= 7) return `In ${delta} days`;
  return formatDisplayDate(dueDateIso);
}

export function advanceScheduleAfterCompletion(
  schedule: ServiceSchedule,
  completedDateIso: string
): ServiceSchedule {
  const nextStart = completedDateIso || DEMO_TODAY;
  if (schedule.method === 'fixed_date') {
    // Fixed date advances by 1 year by default if completed, or stays completed
    const nextDue = addTimeInterval(nextStart, 1, 'years');
    return {
      ...schedule,
      startDate: nextStart,
      lastCompletedDate: completedDateIso,
      nextDueDate: nextDue,
      snoozedUntil: undefined,
    };
  }

  const nextDue = calculateNextDueDate({
    ...schedule,
    startDate: nextStart,
  });

  return {
    ...schedule,
    startDate: nextStart,
    lastCompletedDate: completedDateIso,
    nextDueDate: nextDue,
    snoozedUntil: undefined,
  };
}
