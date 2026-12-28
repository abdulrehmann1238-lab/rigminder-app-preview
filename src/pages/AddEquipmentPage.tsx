import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Camera,
  Upload,
  BookOpen,
  Edit3,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Plus,
  Trash2,
  Clock,
  ArrowRight,
  Search,
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { EQUIPMENT_IMAGES, SUBSCRIPTION_PLANS } from '../data/seedData';
import { CATALOGUE_CATEGORIES, DEMO_CATALOGUE } from '../data/catalogue';
import { addTimeInterval, DEMO_TODAY, formatDisplayDate } from '../utils/scheduleCalculations';
import type { Equipment, ServiceSchedule, TimeUnit } from '../types';
import { EquipmentImage } from '../components/common/EquipmentImage';
import { Modal } from '../components/common/Modal';

interface DraftSchedule {
  id: string;
  task: string;
  intervalValue: number;
  intervalUnit: TimeUnit;
  reminderTime: string;
}

export const AddEquipmentPage: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { equipment, subscriptionTier, addEquipment, addToast } = useAppStore();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [photoUrl, setPhotoUrl] = useState<string>(EQUIPMENT_IMAGES.generator);
  const [scanIndex, setScanIndex] = useState(0);

  // Step 3 fields
  const [name, setName] = useState('Portable Generator');
  const [eqType, setEqType] = useState('Petrol generator');
  const [brand, setBrand] = useState('Voltvale');
  const [model, setModel] = useState('V3500');
  const [category, setCategory] = useState('Generators and power equipment');
  const [location, setLocation] = useState('Garage');

  // Catalogue modal
  const [catalogueOpen, setCatalogueOpen] = useState(false);
  const [catSearch, setCatSearch] = useState('');
  const [catGroup, setCatGroup] = useState('All');

  // Limit modal
  const [limitOpen, setLimitOpen] = useState(false);

  // Step 4 schedules
  const [startDate, setStartDate] = useState(DEMO_TODAY);
  const [draftSchedules, setDraftSchedules] = useState<DraftSchedule[]>([
    { id: 'd-1', task: 'Change engine oil', intervalValue: 3, intervalUnit: 'months', reminderTime: '09:00 AM' },
    { id: 'd-2', task: 'Replace air filter', intervalValue: 6, intervalUnit: 'months', reminderTime: '09:00 AM' },
    { id: 'd-3', task: 'Replace spark plug', intervalValue: 12, intervalUnit: 'months', reminderTime: '09:00 AM' },
  ]);

  const [savedId, setSavedId] = useState<string | null>(null);

  const scanMessages = [
    'Analyzing equipment image…',
    'Identifying equipment category…',
    'Matching equipment details…',
    'Preparing service recommendations…',
  ];

  const startSimulatedScan = (imgUrl: string) => {
    setPhotoUrl(imgUrl);
    setStep(2);
    setScanIndex(0);
    const interval = setInterval(() => {
      setScanIndex((prev) => {
        if (prev >= 3) {
          clearInterval(interval);
          setStep(3);
          return 3;
        }
        return prev + 1;
      });
    }, 550);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      startSimulatedScan(url);
    }
  };

  const handleSave = (withSchedules: boolean) => {
    const limit = SUBSCRIPTION_PLANS[subscriptionTier].limit;
    if (equipment.length >= limit) {
      setLimitOpen(true);
      return;
    }

    const newId = `eq-${Date.now()}`;
    const newEq: Equipment = {
      id: newId,
      name: name.trim() || 'New Equipment',
      type: eqType.trim() || 'Equipment',
      category,
      brand: brand.trim(),
      model: model.trim(),
      location: location.trim() || 'General',
      image: photoUrl,
      createdAt: DEMO_TODAY,
    };

    const schedulesToSave: ServiceSchedule[] = withSchedules
      ? draftSchedules.map((d) => ({
          id: `sch-${Date.now()}-${d.id}`,
          equipmentId: newId,
          task: d.task,
          method: 'recurring_time',
          intervalValue: d.intervalValue,
          intervalUnit: d.intervalUnit,
          startDate,
          nextDueDate: addTimeInterval(startDate, d.intervalValue, d.intervalUnit),
          reminderTime: d.reminderTime,
        }))
      : [];

    const ok = addEquipment(newEq, schedulesToSave);
    if (!ok) {
      setLimitOpen(true);
      return;
    }

    setSavedId(newId);
    addToast(`${newEq.name} added to inventory`, 'success');
    setStep(5);
  };

  const filteredCatalogue = DEMO_CATALOGUE.filter((item) => {
    const matchesQ =
      item.name.toLowerCase().includes(catSearch.toLowerCase()) ||
      item.category.toLowerCase().includes(catSearch.toLowerCase());
    const matchesCat = catGroup === 'All' || item.category === catGroup;
    return matchesQ && matchesCat;
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Step Indicator */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172B38]">
            Add Equipment
          </h1>
          <p className="text-sm text-[#73818A] mt-0.5">Step {step} of 5</p>
        </div>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <span
              key={s}
              className={`h-2 rounded-full transition-all ${
                s === step ? 'w-8 bg-[#426F87]' : s < step ? 'w-3 bg-[#27765D]' : 'w-3 bg-[#E5E9E9]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="space-y-5">
          <div className="bg-[#172B38] text-white rounded-[24px] p-6 sm:p-8 relative overflow-hidden">
            <div className="relative z-10 text-center max-w-md mx-auto">
              <h2 className="font-display text-xl sm:text-2xl font-bold">
                What would you like to maintain?
              </h2>
              <p className="text-sm text-white/75 mt-2">
                Take a photo or upload an image. RigMinder will simulate AI recognition to
                prepopulate equipment details.
              </p>

              {/* Framing box */}
              <div className="mt-6 h-44 rounded-2xl border-2 border-dashed border-white/30 flex flex-col items-center justify-center relative bg-white/5">
                <Camera className="w-8 h-8 text-[#E3EEF3] mb-2" />
                <span className="text-xs text-white/75">Camera framing preview</span>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => startSimulatedScan(EQUIPMENT_IMAGES.generator)}
                  className="inline-flex items-center justify-center gap-2 bg-[#426F87] hover:bg-[#355A6E] text-white font-semibold px-5 py-3 rounded-xl text-sm"
                >
                  <Camera className="w-4 h-4" /> Capture demo photo
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-xl text-sm"
                >
                  <Upload className="w-4 h-4" /> Upload photo
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setCatalogueOpen(true)}
              className="p-4 rounded-2xl bg-white border border-[#E5E9E9] hover:border-[#6E91A3] flex items-center gap-3 text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-[#E3EEF3] text-[#426F87] flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display font-bold text-sm text-[#172B38]">Browse catalogue</p>
                <p className="text-xs text-[#73818A]">17 categories · Representative demo</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setName('');
                setBrand('');
                setModel('');
                setStep(3);
              }}
              className="p-4 rounded-2xl bg-white border border-[#E5E9E9] hover:border-[#6E91A3] flex items-center gap-3 text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EEF2F3] text-[#172B38] flex items-center justify-center">
                <Edit3 className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display font-bold text-sm text-[#172B38]">Add manually</p>
                <p className="text-xs text-[#73818A]">Enter equipment details yourself</p>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* STEP 2 — Simulated AI Scanning */}
      {step === 2 && (
        <div className="bg-white rounded-[24px] border border-[#E5E9E9] p-6 sm:p-8 text-center space-y-5">
          <div className="relative rounded-2xl overflow-hidden h-64 max-w-md mx-auto bg-[#172B38]">
            <EquipmentImage src={photoUrl} alt="Scanning equipment" className="w-full h-full opacity-90" />
            <motion.div
              animate={{ y: ['0%', '100%', '0%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 h-1 bg-[#E3EEF3] shadow-[0_0_12px_rgba(227,238,243,0.9)]"
            />
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E3EEF3] text-[#426F87] text-sm font-semibold">
            <Sparkles className="w-4 h-4 animate-pulse" />
            {scanMessages[scanIndex]}
          </div>
        </div>
      )}

      {/* STEP 3 — AI Recognition Confirmation */}
      {step === 3 && (
        <div className="bg-white rounded-[24px] border border-[#E5E9E9] p-6 space-y-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#27765D] bg-[#E3F2EB] px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" /> AI filled this in
            </span>
            <button
              type="button"
              onClick={() => setCatalogueOpen(true)}
              className="text-xs font-semibold text-[#426F87] hover:underline"
            >
              Search catalogue
            </button>
          </div>

          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FBF1DD] border border-[#F2DFB8] text-xs text-[#B77D32]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>Possible model match:</strong> Confirm the model or leave it blank. A
              manufacturer label photo is optional.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Equipment name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Equipment type</label>
              <input
                type="text"
                value={eqType}
                onChange={(e) => setEqType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Brand</label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Model</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm"
              >
                {CATALOGUE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setModel('');
                setStep(4);
              }}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#73818A] hover:bg-[#EEF2F3]"
            >
              Continue without model
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#426F87] text-white hover:bg-[#355A6E]"
            >
              Confirm model <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4 — AI Service Recommendations */}
      {step === 4 && (
        <div className="bg-white rounded-[24px] border border-[#E5E9E9] p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-[#172B38]">AI recommendations</h2>
              <p className="text-xs text-[#73818A]">
                {brand} {model || eqType} / Example schedule
              </p>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#73818A] mb-1">
                Starting date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value || DEMO_TODAY)}
                className="px-3 py-1.5 rounded-xl border border-[#E5E9E9] text-xs"
              />
            </div>
          </div>

          <div className="space-y-3">
            {draftSchedules.map((d, idx) => {
              const nextDue = addTimeInterval(startDate, d.intervalValue, d.intervalUnit);
              return (
                <div
                  key={d.id}
                  className="p-4 rounded-2xl bg-[#F5F6F4] border border-[#E5E9E9] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={d.task}
                      onChange={(e) => {
                        const copy = [...draftSchedules];
                        copy[idx].task = e.target.value;
                        setDraftSchedules(copy);
                      }}
                      className="font-semibold text-sm text-[#172B38] bg-transparent border-b border-transparent focus:border-[#426F87] focus:outline-none flex-1"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraftSchedules(draftSchedules.filter((item) => item.id !== d.id))
                      }
                      aria-label="Remove task"
                      className="p-1.5 text-[#73818A] hover:text-[#B75B57]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#73818A]" />
                      <span>Every</span>
                      <input
                        type="number"
                        min={1}
                        value={d.intervalValue}
                        onChange={(e) => {
                          const copy = [...draftSchedules];
                          copy[idx].intervalValue = Math.max(1, Number(e.target.value));
                          setDraftSchedules(copy);
                        }}
                        className="w-14 px-2 py-1 rounded-lg border border-[#E5E9E9] bg-white text-center"
                      />
                      <select
                        value={d.intervalUnit}
                        onChange={(e) => {
                          const copy = [...draftSchedules];
                          copy[idx].intervalUnit = e.target.value as TimeUnit;
                          setDraftSchedules(copy);
                        }}
                        className="px-2 py-1 rounded-lg border border-[#E5E9E9] bg-white"
                      >
                        <option value="weeks">weeks</option>
                        <option value="months">months</option>
                        <option value="years">years</option>
                      </select>
                    </div>
                    <span className="font-semibold text-[#426F87]">
                      Next: {formatDisplayDate(nextDue)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              setDraftSchedules([
                ...draftSchedules,
                {
                  id: `d-${Date.now()}`,
                  task: 'General inspection',
                  intervalValue: 3,
                  intervalUnit: 'months',
                  reminderTime: '09:00 AM',
                },
              ])
            }
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#426F87] hover:underline"
          >
            <Plus className="w-4 h-4" /> Add another task
          </button>

          <div className="flex flex-wrap justify-between gap-3 pt-3 border-t border-[#E5E9E9]">
            <button
              type="button"
              onClick={() => handleSave(false)}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#73818A] hover:bg-[#EEF2F3]"
            >
              Save equipment only
            </button>
            <button
              type="button"
              onClick={() => handleSave(true)}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#426F87] text-white hover:bg-[#355A6E]"
            >
              Save {draftSchedules.length} reminders
            </button>
          </div>
        </div>
      )}

      {/* STEP 5 — Success */}
      {step === 5 && (
        <div className="bg-white rounded-[24px] border border-[#E5E9E9] p-8 text-center space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-[#E3F2EB] text-[#27765D] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#172B38]">
              Your equipment is ready.
            </h2>
            <p className="text-sm text-[#73818A] mt-1">
              {name} · {category} · {draftSchedules.length} schedules
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate(`/app/equipment?id=${savedId}`)}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#426F87] text-white hover:bg-[#355A6E]"
            >
              View equipment
            </button>
            <button
              type="button"
              onClick={() => navigate('/app/services')}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#EEF2F3] text-[#172B38] hover:bg-[#E3EEF3]"
            >
              Go to services
            </button>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-5 py-2.5 rounded-xl text-sm font-medium text-[#73818A] hover:bg-[#F5F6F4]"
            >
              Add another item
            </button>
          </div>
        </div>
      )}

      {/* Catalogue Modal */}
      <Modal
        open={catalogueOpen}
        onClose={() => setCatalogueOpen(false)}
        title="Equipment Catalogue"
        subtitle="Representative demo catalogue across 17 categories"
        maxWidthClass="max-w-xl"
      >
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#73818A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search equipment types..."
                value={catSearch}
                onChange={(e) => setCatSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
              />
            </div>
            <select
              value={catGroup}
              onChange={(e) => setCatGroup(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            >
              <option value="All">All 17 categories</option>
              {CATALOGUE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="max-h-72 overflow-y-auto space-y-2">
            {filteredCatalogue.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setEqType(item.name);
                  setName(item.name);
                  setCategory(item.category);
                  setDraftSchedules(
                    item.defaultTasks.map((t, i) => ({
                      id: `cat-t-${i}`,
                      task: t.task,
                      intervalValue: t.intervalValue,
                      intervalUnit: t.intervalUnit,
                      reminderTime: '09:00 AM',
                    }))
                  );
                  setCatalogueOpen(false);
                  setStep(3);
                }}
                className="w-full text-left p-3 rounded-xl bg-[#F5F6F4] hover:bg-[#E3EEF3]/60 border border-[#E5E9E9] flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold text-sm text-[#172B38]">{item.name}</p>
                  <p className="text-xs text-[#73818A]">{item.category}</p>
                </div>
                <span className="text-xs font-semibold text-[#426F87]">Select</span>
              </button>
            ))}
          </div>
        </div>
      </Modal>

      {/* Plan Limit Modal */}
      <Modal
        open={limitOpen}
        onClose={() => setLimitOpen(false)}
        title="Equipment Limit Reached"
        subtitle={`Your ${SUBSCRIPTION_PLANS[subscriptionTier].name} plan supports up to ${SUBSCRIPTION_PLANS[subscriptionTier].limit} items.`}
      >
        <div className="space-y-4">
          <p className="text-sm text-[#202C34]">
            Upgrade your plan in Subscription Management to add more equipment.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setLimitOpen(false)}
              className="px-4 py-2 rounded-xl text-sm text-[#73818A]"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                setLimitOpen(false);
                navigate('/app/subscription');
              }}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#426F87] text-white"
            >
              View plans
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
