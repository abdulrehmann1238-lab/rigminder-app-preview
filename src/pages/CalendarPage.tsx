import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  getDay,
  startOfMonth,
  subMonths,
} from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar as CalIcon, RefreshCw, Info } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { DEMO_TODAY, formatDisplayDate, parseDateSafe } from '../utils/scheduleCalculations';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

export const CalendarPage: React.FC = () => {
  const navigate = useNavigate();
  const { equipment, schedules, calendarConnections, toggleCalendarConnection, toggleCalendarSync } =
    useAppStore();

  const [currentMonth, setCurrentMonth] = useState<Date>(parseDateSafe('2027-04-01'));
  const [selectedDate, setSelectedDate] = useState<string>('2027-04-10');
  const [equipmentFilter, setEquipmentFilter] = useState<string>('All');
  const [syncModalOpen, setSyncModalOpen] = useState(false);

  const equipmentMap = useMemo(() => new Map(equipment.map((e) => [e.id, e])), [equipment]);

  const filteredSchedules = useMemo(() => {
    if (equipmentFilter === 'All') return schedules;
    return schedules.filter((s) => s.equipmentId === equipmentFilter);
  }, [schedules, equipmentFilter]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, typeof schedules>();
    for (const s of filteredSchedules) {
      const list = map.get(s.nextDueDate) || [];
      list.push(s);
      map.set(s.nextDueDate, list);
    }
    return map;
  }, [filteredSchedules]);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const leadingBlanks = getDay(monthStart);

  const selectedEvents = eventsByDate.get(selectedDate) || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172B38]">Calendar</h1>
          <p className="text-sm text-[#73818A] mt-0.5">
            View upcoming maintenance and manage calendar sync.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={equipmentFilter}
            onChange={(e) => setEquipmentFilter(e.target.value)}
            aria-label="Filter calendar by equipment"
            className="px-3.5 py-2 rounded-xl border border-[#E5E9E9] bg-white text-sm"
          >
            <option value="All">All equipment</option>
            {equipment.map((eq) => (
              <option key={eq.id} value={eq.id}>
                {eq.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setSyncModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E5E9E9] hover:border-[#6E91A3] text-sm font-semibold text-[#172B38]"
          >
            <RefreshCw className="w-4 h-4 text-[#426F87]" /> Calendar sync
          </button>
        </div>
      </div>

      {/* Calendar Card */}
      <div className="bg-white rounded-2xl border border-[#E5E9E9] p-4 sm:p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-lg text-[#172B38]">
            {format(currentMonth, 'MMMM yyyy')}
          </h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              aria-label="Previous month"
              className="p-2 rounded-xl hover:bg-[#EEF2F3] text-[#172B38]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setCurrentMonth(parseDateSafe(DEMO_TODAY));
                setSelectedDate(DEMO_TODAY);
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#EEF2F3] text-[#172B38]"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              aria-label="Next month"
              className="p-2 rounded-xl hover:bg-[#EEF2F3] text-[#172B38]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[#73818A] mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="py-1">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: leadingBlanks }).map((_, i) => (
            <div key={`blank-${i}`} className="h-11 sm:h-14" />
          ))}
          {days.map((day) => {
            const iso = format(day, 'yyyy-MM-dd');
            const hasEvents = (eventsByDate.get(iso)?.length || 0) > 0;
            const isSelected = iso === selectedDate;
            const isToday = iso === DEMO_TODAY;
            return (
              <button
                key={iso}
                type="button"
                onClick={() => setSelectedDate(iso)}
                className={`h-11 sm:h-14 rounded-xl flex flex-col items-center justify-center relative transition-colors ${
                  isSelected
                    ? 'bg-[#426F87] text-white font-bold'
                    : isToday
                    ? 'bg-[#E3EEF3] text-[#172B38] font-bold'
                    : 'hover:bg-[#F5F6F4] text-[#202C34]'
                }`}
              >
                <span className="text-sm">{format(day, 'd')}</span>
                {hasEvents && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                      isSelected ? 'bg-white' : 'bg-[#426F87]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Date Events */}
      <div className="bg-white rounded-2xl border border-[#E5E9E9] p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-[#73818A]">Selected date</p>
            <h3 className="font-display font-bold text-lg text-[#172B38]">
              {formatDisplayDate(selectedDate)}
            </h3>
          </div>
          <Badge variant="info">{selectedEvents.length} scheduled</Badge>
        </div>

        {selectedEvents.length === 0 ? (
          <p className="text-sm text-[#73818A]">No services scheduled for this date.</p>
        ) : (
          <div className="space-y-2.5">
            {selectedEvents.map((ev) => {
              const eq = equipmentMap.get(ev.equipmentId);
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => navigate('/app/services')}
                  className="w-full text-left p-3.5 rounded-xl bg-[#F5F6F4] hover:bg-[#E3EEF3]/60 border border-[#E5E9E9] flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <CalIcon className="w-4 h-4 text-[#426F87]" />
                    <div>
                      <p className="font-semibold text-sm text-[#172B38]">
                        {eq?.name || 'Equipment'} — {ev.task}
                      </p>
                      <p className="text-xs text-[#73818A]">
                        {ev.reminderTime || '09:00 AM'} · {eq?.location}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#426F87]">View →</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Calendar Sync Modal */}
      <Modal
        open={syncModalOpen}
        onClose={() => setSyncModalOpen(false)}
        title="Calendar Synchronization"
        subtitle="Simulated one-way calendar connection"
      >
        <div className="space-y-4">
          <div className="p-3.5 rounded-xl bg-[#E3EEF3]/60 border border-[#C7DCE6] flex items-start gap-2.5 text-xs text-[#172B38]">
            <Info className="w-4 h-4 text-[#426F87] shrink-0 mt-0.5" />
            <span>
              <strong>One-way synchronization:</strong> Changes made in RigMinder update the
              corresponding external calendar event using a stable event ID to prevent duplicates.
              Changes made in the external calendar do not update RigMinder.
            </span>
          </div>

          <div className="space-y-2.5">
            {calendarConnections.map((conn) => (
              <div
                key={conn.provider}
                className="p-4 rounded-xl bg-[#F5F6F4] border border-[#E5E9E9] flex items-center justify-between gap-3"
              >
                <div>
                  <p className="font-semibold text-sm text-[#172B38]">{conn.name}</p>
                  <p className="text-xs text-[#73818A]">
                    {conn.connected ? `Connected · Last synced ${conn.lastSynced}` : 'Not connected'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {conn.connected && (
                    <button
                      type="button"
                      onClick={() => toggleCalendarSync(conn.provider)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                        conn.syncEnabled
                          ? 'bg-[#E3F2EB] text-[#27765D]'
                          : 'bg-white border border-[#E5E9E9] text-[#73818A]'
                      }`}
                    >
                      {conn.syncEnabled ? 'Sync On' : 'Sync Paused'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleCalendarConnection(conn.provider, !conn.connected)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                      conn.connected
                        ? 'bg-[#F8E9E7] text-[#B75B57]'
                        : 'bg-[#426F87] text-white'
                    }`}
                  >
                    {conn.connected ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
};
