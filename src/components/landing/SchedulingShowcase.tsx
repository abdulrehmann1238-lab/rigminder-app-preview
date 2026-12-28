import React, { useState } from 'react';
import { addDays, format } from 'date-fns';
import { Calendar, Gauge, Clock, Repeat, Droplets, Hash } from 'lucide-react';
import { calculateUsageEstimatedDays, DEMO_TODAY, formatDisplayDate, parseDateSafe } from '../../utils/scheduleCalculations';

const METHODS = [
  { title: 'Recurring time', example: 'Every 3 months', icon: Repeat },
  { title: 'Distance', example: 'Every 10,000 km', icon: Gauge },
  { title: 'Operating hours', example: 'Every 250 hours', icon: Clock },
  { title: 'Usage count', example: 'Every 500 uses', icon: Hash },
  { title: 'Volume', example: 'Every 2,000 litres', icon: Droplets },
  { title: 'Fixed date', example: 'A specific calendar date', icon: Calendar },
];

export const SchedulingShowcase: React.FC = () => {
  const [remainingKm, setRemainingKm] = useState(3200);
  const [dailyKm, setDailyKm] = useState(50);
  const [startDate, setStartDate] = useState(DEMO_TODAY);

  const estDays = calculateUsageEstimatedDays(remainingKm, dailyKm);
  const estDateIso =
    estDays !== null ? format(addDays(parseDateSafe(startDate), estDays), 'yyyy-MM-dd') : null;

  return (
    <section className="py-20 sm:py-28 bg-[#F5F6F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#426F87]">
            Smart Scheduling Engine
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-[42px] font-bold text-[#172B38] leading-tight">
            Different equipment. Different schedules. One intelligent calendar.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 6 Methods Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {METHODS.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.title}
                  className="bg-white rounded-2xl border border-[#E5E9E9] p-5 flex items-start gap-3.5 hover:border-[#6E91A3] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E3EEF3] text-[#426F87] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#172B38] text-base">{m.title}</h3>
                    <p className="text-sm text-[#73818A] mt-0.5">{m.example}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Calculator */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E9E9] p-6 shadow-xs">
            <h3 className="font-display font-bold text-lg text-[#172B38]">
              Estimated Service Date Calculator
            </h3>
            <p className="text-xs text-[#73818A] mt-1">
              Estimated days remaining = Remaining usage ÷ Average daily usage.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#202C34] mb-1">
                  Distance remaining (km)
                </label>
                <input
                  type="number"
                  min={1}
                  value={remainingKm}
                  onChange={(e) => setRemainingKm(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm focus:outline-none focus:border-[#426F87]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202C34] mb-1">
                  Average daily usage (km / day)
                </label>
                <input
                  type="number"
                  min={1}
                  value={dailyKm}
                  onChange={(e) => setDailyKm(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm focus:outline-none focus:border-[#426F87]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202C34] mb-1">
                  Starting date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value || DEMO_TODAY)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E9E9] text-sm focus:outline-none focus:border-[#426F87]"
                />
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-[#E3EEF3]/60 border border-[#C7DCE6]">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#73818A]">Estimated days remaining</span>
                <span className="font-bold text-[#172B38]">
                  {estDays !== null ? `${estDays} days` : 'Enter valid usage'}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm mt-2 pt-2 border-t border-[#C7DCE6]">
                <span className="text-[#73818A]">Estimated service date</span>
                <span className="font-bold text-[#426F87]">
                  {estDateIso ? formatDisplayDate(estDateIso) : '—'}
                </span>
              </div>
              <p className="text-[11px] text-[#73818A] mt-2">
                When both time and usage deadlines exist, RigMinder uses whichever produces the
                earlier date.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
