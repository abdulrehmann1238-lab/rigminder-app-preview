import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Search,
  Plus,
  Copy,
  Edit3,
  Trash2,
  CheckCircle2,
  Phone,
  ShieldCheck,
  FileText,
  CalendarPlus,
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import {
  calculateNextDueDate,
  DEMO_TODAY,
  formatDisplayDate,
  getDaysDeltaFromDemoToday,
} from '../utils/scheduleCalculations';
import type { Equipment, EquipmentStatus, ScheduleMethod, ServiceSchedule } from '../types';
import { EquipmentImage } from '../components/common/EquipmentImage';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { ContactProviderModal } from '../components/services/ContactProviderModal';
import { SUBSCRIPTION_PLANS } from '../data/seedData';

export const EquipmentPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    equipment,
    schedules,
    history,
    providers,
    subscriptionTier,
    addEquipment,
    updateEquipment,
    deleteEquipment,
    addSchedule,
    completeService,
    addToast,
  } = useAppStore();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | EquipmentStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const [selectedEq, setSelectedEq] = useState<Equipment | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [duplicateOpen, setDuplicateOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [addScheduleOpen, setAddScheduleOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  // Edit / Duplicate form state
  const [formName, setFormName] = useState('');
  const [formLocation, setFormLocation] = useState('');
  const [formBrand, setFormBrand] = useState('');
  const [formModel, setFormModel] = useState('');
  const [formNotes, setFormNotes] = useState('');

  // Add schedule state
  const [newTask, setNewTask] = useState('');
  const [newMethod, setNewMethod] = useState<ScheduleMethod>('recurring_time');
  const [newInterval, setNewInterval] = useState(3);

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      const found = equipment.find((e) => e.id === id);
      if (found) setSelectedEq(found);
    }
  }, [searchParams, equipment]);

  const getEquipmentMeta = (eqId: string) => {
    const eqSchedules = schedules
      .filter((s) => s.equipmentId === eqId)
      .sort((a, b) => a.nextDueDate.localeCompare(b.nextDueDate));
    const next = eqSchedules[0];
    let status: EquipmentStatus = 'up_to_date';
    if (next) {
      const delta = getDaysDeltaFromDemoToday(next.nextDueDate);
      if (delta < 0) status = 'overdue';
      else if (delta <= 7) status = 'due_soon';
    }
    return { eqSchedules, next, status };
  };

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(equipment.map((e) => e.category)))],
    [equipment]
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return equipment.filter((eq) => {
      const matchesQ =
        eq.name.toLowerCase().includes(q) ||
        eq.category.toLowerCase().includes(q) ||
        eq.brand.toLowerCase().includes(q) ||
        eq.model.toLowerCase().includes(q) ||
        eq.location.toLowerCase().includes(q);
      if (!matchesQ) return false;
      if (categoryFilter !== 'All' && eq.category !== categoryFilter) return false;
      if (statusFilter !== 'all') {
        const { status } = getEquipmentMeta(eq.id);
        if (status !== statusFilter) return false;
      }
      return true;
    });
  }, [equipment, search, categoryFilter, statusFilter, schedules]);

  const openEdit = (eq: Equipment) => {
    setFormName(eq.name);
    setFormLocation(eq.location);
    setFormBrand(eq.brand);
    setFormModel(eq.model);
    setFormNotes(eq.notes || '');
    setEditOpen(true);
  };

  const openDuplicate = (eq: Equipment) => {
    setFormName(`${eq.name} (Copy)`);
    setFormLocation(eq.location);
    setFormBrand(eq.brand);
    setFormModel(eq.model);
    setDuplicateOpen(true);
  };

  const handleSaveEdit = () => {
    if (!selectedEq) return;
    updateEquipment(selectedEq.id, {
      name: formName.trim() || selectedEq.name,
      location: formLocation.trim() || selectedEq.location,
      brand: formBrand.trim(),
      model: formModel.trim(),
      notes: formNotes.trim(),
    });
    setSelectedEq({
      ...selectedEq,
      name: formName.trim() || selectedEq.name,
      location: formLocation.trim() || selectedEq.location,
      brand: formBrand.trim(),
      model: formModel.trim(),
      notes: formNotes.trim(),
    });
    addToast('Equipment updated', 'success');
    setEditOpen(false);
  };

  const handleSaveDuplicate = () => {
    if (!selectedEq) return;
    const newId = `eq-${Date.now()}`;
    const ok = addEquipment({
      ...selectedEq,
      id: newId,
      name: formName.trim() || `${selectedEq.name} (Copy)`,
      location: formLocation.trim() || selectedEq.location,
      brand: formBrand.trim(),
      model: formModel.trim(),
      createdAt: DEMO_TODAY,
    });
    if (!ok) {
      addToast(
        `Plan limit reached (${SUBSCRIPTION_PLANS[subscriptionTier].limit} items). Upgrade to add more.`,
        'warning'
      );
      return;
    }
    addToast('Equipment duplicated with independent history', 'success');
    setDuplicateOpen(false);
    setSelectedEq(null);
  };

  const handleAddSchedule = () => {
    if (!selectedEq || !newTask.trim()) return;
    const nextDue = calculateNextDueDate({
      method: newMethod,
      intervalValue: newInterval,
      intervalUnit: 'months',
      startDate: DEMO_TODAY,
      nextDueDate: DEMO_TODAY,
    });
    const sch: ServiceSchedule = {
      id: `sch-${Date.now()}`,
      equipmentId: selectedEq.id,
      task: newTask.trim(),
      method: newMethod,
      intervalValue: newInterval,
      intervalUnit: 'months',
      startDate: DEMO_TODAY,
      nextDueDate: nextDue,
      reminderTime: '09:00 AM',
    };
    addSchedule(sch);
    addToast('Service schedule added', 'success');
    setNewTask('');
    setAddScheduleOpen(false);
  };

  const selectedMeta = selectedEq ? getEquipmentMeta(selectedEq.id) : null;
  const selectedHistory = selectedEq
    ? history.filter((h) => h.equipmentId === selectedEq.id)
    : [];
  const selectedProvider = selectedEq?.providerId
    ? providers.find((p) => p.id === selectedEq.providerId)
    : undefined;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172B38]">
            Equipment <span className="text-base font-normal text-[#73818A]">({equipment.length})</span>
          </h1>
          <p className="text-sm text-[#73818A] mt-0.5">Everything you maintain, in one place.</p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/app/add')}
          className="inline-flex items-center justify-center gap-2 bg-[#426F87] hover:bg-[#355A6E] text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" /> Add equipment
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#73818A] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, brand, model, or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E5E9E9] bg-white text-sm focus:outline-none focus:border-[#426F87]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | EquipmentStatus)}
          aria-label="Filter by status"
          className="px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] bg-white text-sm focus:outline-none focus:border-[#426F87]"
        >
          <option value="all">All statuses</option>
          <option value="overdue">Overdue</option>
          <option value="due_soon">Due soon</option>
          <option value="up_to_date">Up to date</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by category"
          className="px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] bg-white text-sm focus:outline-none focus:border-[#426F87]"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === 'All' ? 'All categories' : c}
            </option>
          ))}
        </select>
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((eq) => {
          const { eqSchedules, next, status } = getEquipmentMeta(eq.id);
          return (
            <button
              key={eq.id}
              type="button"
              onClick={() => setSelectedEq(eq)}
              className="text-left bg-white rounded-2xl border border-[#E5E9E9] hover:border-[#6E91A3] overflow-hidden transition-all flex flex-col"
            >
              <div className="h-44 w-full overflow-hidden">
                <EquipmentImage src={eq.image} alt={eq.name} className="w-full h-full" />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-bold text-[#172B38]">{eq.name}</h3>
                    <Badge
                      variant={
                        status === 'overdue'
                          ? 'overdue'
                          : status === 'due_soon'
                          ? 'warning'
                          : 'success'
                      }
                    >
                      {status === 'overdue'
                        ? 'Overdue'
                        : status === 'due_soon'
                        ? 'Due soon'
                        : 'Up to date'}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#73818A] mt-0.5">
                    {eq.brand} {eq.model} · {eq.location}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E5E9E9] flex items-center justify-between text-xs">
                  <span className="text-[#426F87] font-medium">
                    {next ? `Next: ${formatDisplayDate(next.nextDueDate)}` : 'No schedule'}
                  </span>
                  <span className="text-[#73818A]">{eqSchedules.length} schedules</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Equipment Detail Modal */}
      <Modal
        open={
          Boolean(selectedEq) &&
          !editOpen &&
          !duplicateOpen &&
          !deleteConfirmOpen &&
          !addScheduleOpen &&
          !contactOpen
        }
        onClose={() => {
          setSelectedEq(null);
          if (searchParams.has('id')) {
            searchParams.delete('id');
            setSearchParams(searchParams);
          }
        }}
        title={selectedEq?.name || 'Equipment'}
        subtitle={
          selectedEq
            ? `${selectedEq.category} · ${selectedEq.brand} ${selectedEq.model} · ${selectedEq.location}`
            : undefined
        }
        maxWidthClass="max-w-2xl"
      >
        {selectedEq && selectedMeta && (
          <div className="space-y-6">
            <EquipmentImage
              src={selectedEq.image}
              alt={selectedEq.name}
              className="w-full h-52 rounded-2xl"
            />

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => openEdit(selectedEq)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EEF2F3] hover:bg-[#E3EEF3] text-xs font-semibold text-[#172B38]"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                type="button"
                onClick={() => setAddScheduleOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EEF2F3] hover:bg-[#E3EEF3] text-xs font-semibold text-[#172B38]"
              >
                <CalendarPlus className="w-3.5 h-3.5" /> Add schedule
              </button>
              <button
                type="button"
                onClick={() => openDuplicate(selectedEq)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EEF2F3] hover:bg-[#E3EEF3] text-xs font-semibold text-[#172B38]"
              >
                <Copy className="w-3.5 h-3.5" /> Duplicate
              </button>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EEF2F3] hover:bg-[#E3EEF3] text-xs font-semibold text-[#172B38]"
              >
                <Phone className="w-3.5 h-3.5" /> Provider
              </button>
              <button
                type="button"
                onClick={() => setDeleteConfirmOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F8E9E7] hover:bg-[#f2d6d3] text-xs font-semibold text-[#B75B57] ml-auto"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>

            {/* Service Schedules */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#73818A] mb-2">
                Service schedules ({selectedMeta.eqSchedules.length})
              </h3>
              {selectedMeta.eqSchedules.length === 0 ? (
                <p className="text-sm text-[#73818A]">No active schedules.</p>
              ) : (
                <div className="space-y-2">
                  {selectedMeta.eqSchedules.map((sch) => (
                    <div
                      key={sch.id}
                      className="p-3 rounded-xl bg-[#F5F6F4] border border-[#E5E9E9] flex items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#172B38]">{sch.task}</p>
                        <p className="text-xs text-[#73818A]">
                          Next: {formatDisplayDate(sch.nextDueDate)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          completeService({
                            scheduleId: sch.id,
                            equipmentId: selectedEq.id,
                            task: sch.task,
                            completedDate: DEMO_TODAY,
                            technician: selectedProvider?.name || 'Jody Taylor',
                          })
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E3F2EB] text-[#27765D] text-xs font-semibold hover:bg-[#d2ebdf]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Complete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Service History */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#73818A] mb-2">
                Service history ({selectedHistory.length})
              </h3>
              {selectedHistory.length === 0 ? (
                <p className="text-sm text-[#73818A]">No completed services recorded yet.</p>
              ) : (
                <div className="space-y-2">
                  {selectedHistory.map((h) => (
                    <div
                      key={h.id}
                      className="p-3 rounded-xl bg-white border border-[#E5E9E9] text-sm"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#172B38]">{h.task}</span>
                        <span className="text-xs text-[#73818A]">
                          {formatDisplayDate(h.completedDate)}
                        </span>
                      </div>
                      <p className="text-xs text-[#73818A] mt-0.5">Technician: {h.technician}</p>
                      {h.notes && <p className="text-xs text-[#202C34] mt-1">{h.notes}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Warranty & Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#F5F6F4] border border-[#E5E9E9]">
                <p className="text-xs font-semibold text-[#73818A] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#426F87]" /> Warranty
                </p>
                <p className="text-xs text-[#202C34] mt-1">
                  {selectedEq.warranty || 'No warranty details added'}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F5F6F4] border border-[#E5E9E9]">
                <p className="text-xs font-semibold text-[#73818A] flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#426F87]" /> Notes
                </p>
                <p className="text-xs text-[#202C34] mt-1">
                  {selectedEq.notes || 'No notes added'}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Equipment">
        <div className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold mb-1">Name</label>
            <input
              type="text"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Location</label>
            <input
              type="text"
              value={formLocation}
              onChange={(e) => setFormLocation(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Brand</label>
              <input
                type="text"
                value={formBrand}
                onChange={(e) => setFormBrand(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E5E9E9] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Model</label>
              <input
                type="text"
                value={formModel}
                onChange={(e) => setFormModel(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E5E9E9] text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Notes</label>
            <textarea
              rows={2}
              value={formNotes}
              onChange={(e) => setFormNotes(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditOpen(false)}
              className="px-4 py-2 rounded-xl text-sm text-[#73818A]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveEdit}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#426F87] text-white"
            >
              Save changes
            </button>
          </div>
        </div>
      </Modal>

      {/* Duplicate Modal */}
      <Modal
        open={duplicateOpen}
        onClose={() => setDuplicateOpen(false)}
        title="Duplicate Equipment"
        subtitle="Creates a separate item with independent service history"
      >
        <div className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold mb-1">New equipment name</label>
            <input
              type="text"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Location</label>
            <input
              type="text"
              value={formLocation}
              onChange={(e) => setFormLocation(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setDuplicateOpen(false)}
              className="px-4 py-2 rounded-xl text-sm text-[#73818A]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveDuplicate}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#426F87] text-white"
            >
              Create duplicate
            </button>
          </div>
        </div>
      </Modal>

      {/* Add Schedule Modal */}
      <Modal
        open={addScheduleOpen}
        onClose={() => setAddScheduleOpen(false)}
        title="Add Service Schedule"
      >
        <div className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold mb-1">Service task</label>
            <input
              type="text"
              placeholder="e.g. Inspect drive belt"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Method</label>
              <select
                value={newMethod}
                onChange={(e) => setNewMethod(e.target.value as ScheduleMethod)}
                className="w-full px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
              >
                <option value="recurring_time">Recurring time</option>
                <option value="fixed_date">Fixed date</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Every (months)</label>
              <input
                type="number"
                min={1}
                value={newInterval}
                onChange={(e) => setNewInterval(Math.max(1, Number(e.target.value)))}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E5E9E9] text-sm"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAddScheduleOpen(false)}
              className="px-4 py-2 rounded-xl text-sm text-[#73818A]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAddSchedule}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#426F87] text-white"
            >
              Add schedule
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation */}
      <Modal
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        title="Delete Equipment?"
        subtitle="This will remove the equipment and its service history from the demo."
      >
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => setDeleteConfirmOpen(false)}
            className="px-4 py-2 rounded-xl text-sm text-[#73818A]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              if (selectedEq) {
                deleteEquipment(selectedEq.id);
                addToast('Equipment deleted', 'info');
              }
              setDeleteConfirmOpen(false);
              setSelectedEq(null);
            }}
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#B75B57] text-white"
          >
            Delete
          </button>
        </div>
      </Modal>

      <ContactProviderModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        equipment={selectedEq || undefined}
      />
    </div>
  );
};
