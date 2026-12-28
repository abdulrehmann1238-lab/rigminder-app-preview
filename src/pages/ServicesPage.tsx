import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  ChevronRight,
  CheckCircle2,
  Calendar as CalendarIcon,
  Phone,
  Package,
  AlarmClock,
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import {
  DEMO_TODAY,
  formatDisplayDate,
  getDueStatusGroup,
  getHumanDueLabel,
} from '../utils/scheduleCalculations';
import { EquipmentImage } from '../components/common/EquipmentImage';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { ContactProviderModal } from '../components/services/ContactProviderModal';
import type { ServiceSchedule } from '../types';

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    equipment,
    schedules,
    history,
    providers,
    snoozeScheduleOneDay,
    rescheduleService,
    completeService,
  } = useAppStore();

  const [tab, setTab] = useState<'upcoming' | 'history'>('upcoming');
  const [search, setSearch] = useState('');
  const [selectedSchedule, setSelectedSchedule] = useState<ServiceSchedule | null>(null);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [completeOpen, setCompleteOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  // Reschedule form
  const [newDate, setNewDate] = useState(DEMO_TODAY);
  const [newTime, setNewTime] = useState('09:00 AM');

  // Complete form
  const [completedDate, setCompletedDate] = useState(DEMO_TODAY);
  const [technician, setTechnician] = useState('');
  const [notes, setNotes] = useState('');

  const equipmentMap = useMemo(() => {
    const map = new Map(equipment.map((e) => [e.id, e]));
    return map;
  }, [equipment]);

  const filteredSchedules = useMemo(() => {
    return schedules
      .filter((s) => {
        const eq = equipmentMap.get(s.equipmentId);
        if (!eq) return false;
        const q = search.toLowerCase();
        return (
          s.task.toLowerCase().includes(q) ||
          eq.name.toLowerCase().includes(q) ||
          eq.location.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.nextDueDate.localeCompare(b.nextDueDate));
  }, [schedules, equipmentMap, search]);

  const grouped = useMemo(() => {
    const groups: Record<'overdue' | 'today' | 'this_week' | 'upcoming', ServiceSchedule[]> = {
      overdue: [],
      today: [],
      this_week: [],
      upcoming: [],
    };
    for (const s of filteredSchedules) {
      groups[getDueStatusGroup(s.nextDueDate)].push(s);
    }
    return groups;
  }, [filteredSchedules]);

  const filteredHistory = useMemo(() => {
    const q = search.toLowerCase();
    return history.filter(
      (h) =>
        h.equipmentName.toLowerCase().includes(q) ||
        h.task.toLowerCase().includes(q) ||
        h.technician.toLowerCase().includes(q)
    );
  }, [history, search]);

  const selectedEq = selectedSchedule ? equipmentMap.get(selectedSchedule.equipmentId) : undefined;
  const selectedProvider = selectedEq?.providerId
    ? providers.find((p) => p.id === selectedEq.providerId)
    : undefined;

  const openDetail = (s: ServiceSchedule) => {
    setSelectedSchedule(s);
    setNewDate(s.nextDueDate);
    setNewTime(s.reminderTime || '09:00 AM');
    const eq = equipmentMap.get(s.equipmentId);
    const prov = eq?.providerId ? providers.find((p) => p.id === eq.providerId) : undefined;
    setTechnician(prov?.name || 'Jody Taylor');
    setCompletedDate(DEMO_TODAY);
    setNotes('');
  };

  const renderGroup = (
    title: string,
    items: ServiceSchedule[],
    variant: 'overdue' | 'warning' | 'info' | 'neutral'
  ) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#73818A]">{title}</h2>
          <span className="text-xs text-[#73818A]">{items.length}</span>
        </div>
        <div className="space-y-2.5">
          {items.map((s) => {
            const eq = equipmentMap.get(s.equipmentId);
            if (!eq) return null;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => openDetail(s)}
                className="w-full text-left bg-white hover:bg-[#FAFBFB] rounded-2xl border border-[#E5E9E9] hover:border-[#6E91A3] p-3.5 sm:p-4 flex items-center gap-3.5 transition-all"
              >
                <EquipmentImage
                  src={eq.image}
                  alt={eq.name}
                  className="w-14 h-14 rounded-xl shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display font-bold text-[#172B38] truncate">{eq.name}</p>
                    <Badge variant={variant}>{getHumanDueLabel(s.nextDueDate)}</Badge>
                  </div>
                  <p className="text-sm text-[#202C34] truncate mt-0.5">{s.task}</p>
                  <p className="text-xs text-[#73818A] mt-0.5">
                    {eq.location} · Due {formatDisplayDate(s.nextDueDate)}
                    {s.reminderTime ? ` · ${s.reminderTime}` : ''}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#73818A] shrink-0" />
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172B38]">Services</h1>
          <p className="text-sm text-[#73818A] mt-0.5">
            Stay ahead of every maintenance task.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#73818A] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E5E9E9] bg-white text-sm focus:outline-none focus:border-[#426F87]"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="inline-flex p-1 rounded-xl bg-[#EEF2F3] border border-[#E5E9E9]">
        <button
          type="button"
          onClick={() => setTab('upcoming')}
          className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
            tab === 'upcoming' ? 'bg-white text-[#172B38] shadow-xs' : 'text-[#73818A]'
          }`}
        >
          Upcoming ({filteredSchedules.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('history')}
          className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
            tab === 'history' ? 'bg-white text-[#172B38] shadow-xs' : 'text-[#73818A]'
          }`}
        >
          History ({filteredHistory.length})
        </button>
      </div>

      {/* Content */}
      {tab === 'upcoming' ? (
        <div className="space-y-6">
          {renderGroup('Overdue', grouped.overdue, 'overdue')}
          {renderGroup('Today', grouped.today, 'warning')}
          {renderGroup('This week', grouped.this_week, 'info')}
          {renderGroup('Upcoming', grouped.upcoming, 'neutral')}

          {filteredSchedules.length === 0 && (
            <div className="bg-white rounded-2xl border border-[#E5E9E9] p-10 text-center">
              <CheckCircle2 className="w-10 h-10 text-[#27765D] mx-auto" />
              <p className="mt-3 font-display font-bold text-[#172B38]">All caught up</p>
              <p className="text-sm text-[#73818A] mt-1">
                No upcoming services match your search.
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredHistory.map((h) => (
            <div
              key={h.id}
              className="bg-white rounded-2xl border border-[#E5E9E9] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E3F2EB] text-[#27765D] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-bold text-[#172B38]">
                    {h.equipmentName} — {h.task}
                  </p>
                  <p className="text-xs text-[#73818A] mt-0.5">
                    Completed {formatDisplayDate(h.completedDate)} · Technician: {h.technician}
                  </p>
                  {h.notes && <p className="text-xs text-[#202C34] mt-1">{h.notes}</p>}
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/app/equipment?id=${h.equipmentId}`)}
                className="text-xs font-semibold text-[#426F87] hover:underline self-start sm:self-center shrink-0"
              >
                View equipment →
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Service Detail Modal */}
      <Modal
        open={Boolean(selectedSchedule) && !rescheduleOpen && !completeOpen && !contactOpen}
        onClose={() => setSelectedSchedule(null)}
        title={selectedSchedule?.task || 'Service Details'}
        subtitle={selectedEq ? `${selectedEq.name} · ${selectedEq.location}` : undefined}
      >
        {selectedSchedule && selectedEq && (
          <div className="space-y-5">
            <EquipmentImage
              src={selectedEq.image}
              alt={selectedEq.name}
              className="w-full h-44 rounded-2xl"
            />

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 rounded-xl bg-[#F5F6F4]">
                <p className="text-xs text-[#73818A]">Due date</p>
                <p className="font-semibold text-[#172B38] mt-0.5">
                  {formatDisplayDate(selectedSchedule.nextDueDate)}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#F5F6F4]">
                <p className="text-xs text-[#73818A]">Status</p>
                <p className="font-semibold text-[#172B38] mt-0.5">
                  {getHumanDueLabel(selectedSchedule.nextDueDate)}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#F5F6F4]">
                <p className="text-xs text-[#73818A]">Location</p>
                <p className="font-semibold text-[#172B38] mt-0.5">{selectedEq.location}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F5F6F4]">
                <p className="text-xs text-[#73818A]">Technician</p>
                <p className="font-semibold text-[#172B38] mt-0.5">
                  {selectedProvider?.name || 'Self / Unassigned'}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => setCompleteOpen(true)}
                className="w-full py-3 rounded-xl bg-[#426F87] hover:bg-[#355A6E] text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" /> Mark serviced
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    snoozeScheduleOneDay(selectedSchedule.id);
                    setSelectedSchedule(null);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-[#EEF2F3] hover:bg-[#E3EEF3] text-[#172B38] font-semibold text-xs flex items-center justify-center gap-1.5"
                >
                  <AlarmClock className="w-4 h-4" /> Snooze 1 day
                </button>
                <button
                  type="button"
                  onClick={() => setRescheduleOpen(true)}
                  className="py-2.5 px-3 rounded-xl bg-[#EEF2F3] hover:bg-[#E3EEF3] text-[#172B38] font-semibold text-xs flex items-center justify-center gap-1.5"
                >
                  <CalendarIcon className="w-4 h-4" /> Reschedule
                </button>
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="py-2.5 px-3 rounded-xl bg-[#EEF2F3] hover:bg-[#E3EEF3] text-[#172B38] font-semibold text-xs flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-4 h-4" /> Contact provider
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSchedule(null);
                    navigate(`/app/equipment?id=${selectedEq.id}`);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-[#EEF2F3] hover:bg-[#E3EEF3] text-[#172B38] font-semibold text-xs flex items-center justify-center gap-1.5"
                >
                  <Package className="w-4 h-4" /> View equipment
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Reschedule Modal */}
      <Modal
        open={rescheduleOpen}
        onClose={() => setRescheduleOpen(false)}
        title="Reschedule Service"
        subtitle={selectedSchedule?.task}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#202C34] mb-1">New date</label>
            <input
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#202C34] mb-1">Reminder time</label>
            <input
              type="text"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              placeholder="09:00 AM"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setRescheduleOpen(false)}
              className="px-4 py-2 rounded-xl text-sm font-medium text-[#73818A] hover:bg-[#EEF2F3]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                if (selectedSchedule) {
                  rescheduleService(selectedSchedule.id, newDate, newTime);
                }
                setRescheduleOpen(false);
                setSelectedSchedule(null);
              }}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#426F87] text-white hover:bg-[#355A6E]"
            >
              Save schedule
            </button>
          </div>
        </div>
      </Modal>

      {/* Mark Serviced Modal */}
      <Modal
        open={completeOpen}
        onClose={() => setCompleteOpen(false)}
        title="Complete Service"
        subtitle={selectedSchedule?.task}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#202C34] mb-1">
              Completed date
            </label>
            <input
              type="date"
              value={completedDate}
              onChange={(e) => setCompletedDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#202C34] mb-1">
              Technician / Provider
            </label>
            <input
              type="text"
              value={technician}
              onChange={(e) => setTechnician(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#202C34] mb-1">
              Notes (optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Parts replaced, observations, or invoice reference..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCompleteOpen(false)}
              className="px-4 py-2 rounded-xl text-sm font-medium text-[#73818A] hover:bg-[#EEF2F3]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                if (selectedSchedule && selectedEq) {
                  completeService({
                    scheduleId: selectedSchedule.id,
                    equipmentId: selectedEq.id,
                    task: selectedSchedule.task,
                    completedDate,
                    technician: technician || 'Jody Taylor',
                    notes,
                  });
                }
                setCompleteOpen(false);
                setSelectedSchedule(null);
              }}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#27765D] text-white hover:bg-[#1f5e4a]"
            >
              Confirm completion
            </button>
          </div>
        </div>
      </Modal>

      {/* Contact Provider Modal */}
      <ContactProviderModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        equipment={selectedEq}
        taskName={selectedSchedule?.task}
      />
    </div>
  );
};
