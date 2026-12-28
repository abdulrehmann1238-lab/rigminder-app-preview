import React, { useState } from 'react';
import { Check, Layers, Lock } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { EQUIPMENT_IMAGES, SUBSCRIPTION_PLANS } from '../data/seedData';
import type { SubscriptionTier } from '../types';
import { Badge } from '../components/common/Badge';
import { addTimeInterval, DEMO_TODAY } from '../utils/scheduleCalculations';

export const SubscriptionPage: React.FC = () => {
  const {
    equipment,
    subscriptionTier,
    subscriptionCancelled,
    setSubscriptionTier,
    cancelSubscription,
    restorePurchases,
    bulkAddEquipment,
    addToast,
  } = useAppStore();

  const [bulkType, setBulkType] = useState('Air conditioner');
  const [bulkNamePrefix, setBulkNamePrefix] = useState('Bedroom AC');
  const [bulkQty, setBulkQty] = useState(5);
  const [bulkLocPrefix, setBulkLocPrefix] = useState('Room');

  const currentPlan = SUBSCRIPTION_PLANS[subscriptionTier];
  const usagePct = Math.min(100, Math.round((equipment.length / currentPlan.limit) * 100));

  const previewItems = Array.from({ length: Math.min(10, Math.max(1, bulkQty)) }).map((_, i) => ({
    name: `${bulkNamePrefix} — ${bulkLocPrefix} ${String(i + 1).padStart(2, '0')}`,
    location: `${bulkLocPrefix} ${String(i + 1).padStart(2, '0')}`,
  }));

  const handleBulkRegister = () => {
    if (subscriptionTier !== 'ultra') {
      addToast('Bulk registration is exclusive to the ULTRA plan', 'warning');
      return;
    }
    const now = Date.now();
    const newItems = Array.from({ length: bulkQty }).map((_, i) => ({
      id: `eq-bulk-${now}-${i}`,
      name: `${bulkNamePrefix} — ${bulkLocPrefix} ${String(i + 1).padStart(2, '0')}`,
      type: bulkType,
      category: 'Air conditioning',
      brand: 'CoolAir',
      model: 'Commercial Split',
      location: `${bulkLocPrefix} ${String(i + 1).padStart(2, '0')}`,
      image: EQUIPMENT_IMAGES.ac,
      createdAt: DEMO_TODAY,
    }));

    const newSchedules = newItems.map((item, i) => ({
      id: `sch-bulk-${now}-${i}`,
      equipmentId: item.id,
      task: 'Filter cleaning',
      method: 'recurring_time' as const,
      intervalValue: 3,
      intervalUnit: 'months' as const,
      startDate: DEMO_TODAY,
      nextDueDate: addTimeInterval(DEMO_TODAY, 3, 'months'),
      reminderTime: '09:00 AM',
    }));

    const ok = bulkAddEquipment(newItems, newSchedules);
    if (!ok) {
      addToast('Not enough remaining equipment slots on your plan', 'warning');
      return;
    }
    addToast(`Registered ${bulkQty} equipment items with independent schedules`, 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172B38]">
            Subscription
          </h1>
          <p className="text-sm text-[#73818A] mt-0.5">
            Simulated billing &amp; equipment capacity management.
          </p>
        </div>
        <button
          type="button"
          onClick={restorePurchases}
          className="px-4 py-2 rounded-xl bg-white border border-[#E5E9E9] text-xs font-semibold text-[#172B38] hover:bg-[#EEF2F3]"
        >
          Restore purchases
        </button>
      </div>

      {/* Usage Card */}
      <div className="bg-white rounded-2xl border border-[#E5E9E9] p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#73818A]">Current plan</p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="font-display font-bold text-xl text-[#172B38]">
                {currentPlan.name}
              </span>
              {subscriptionCancelled && <Badge variant="warning">Cancelled (demo)</Badge>}
            </div>
          </div>
          <span className="text-sm font-semibold text-[#426F87]">
            {equipment.length} / {currentPlan.limit} equipment items
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-[#EEF2F3] overflow-hidden">
          <div
            className="h-full bg-[#426F87] rounded-full transition-all"
            style={{ width: `${usagePct}%` }}
          />
        </div>
      </div>

      {/* 3 Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {(['plus', 'pro', 'ultra'] as SubscriptionTier[]).map((tierKey) => {
          const plan = SUBSCRIPTION_PLANS[tierKey];
          const isCurrent = subscriptionTier === tierKey;
          return (
            <div
              key={tierKey}
              className={`bg-white rounded-2xl border p-5 flex flex-col justify-between ${
                isCurrent ? 'border-[#426F87] ring-1 ring-[#426F87]' : 'border-[#E5E9E9]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-lg text-[#172B38]">{plan.name}</h2>
                  {isCurrent && <Badge variant="info">Current</Badge>}
                </div>
                <p className="text-xs font-semibold text-[#426F87] mt-1">
                  Pricing to be announced
                </p>
                <p className="text-xs text-[#73818A] mt-2">{plan.description}</p>

                <ul className="mt-4 space-y-2 text-xs text-[#202C34]">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#27765D] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                {isCurrent ? (
                  <button
                    type="button"
                    onClick={cancelSubscription}
                    className="w-full py-2.5 rounded-xl bg-[#EEF2F3] text-[#73818A] text-xs font-semibold hover:bg-[#F8E9E7] hover:text-[#B75B57]"
                  >
                    Cancel subscription
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSubscriptionTier(tierKey)}
                    className="w-full py-2.5 rounded-xl bg-[#426F87] text-white text-xs font-semibold hover:bg-[#355A6E]"
                  >
                    Switch to {plan.name}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Ultra Bulk Registration */}
      <div className="bg-white rounded-2xl border border-[#E5E9E9] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#E3EEF3] text-[#426F87] flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-[#172B38]">
                Bulk Equipment Registration
              </h2>
              <p className="text-xs text-[#73818A]">Exclusive to ULTRA plan</p>
            </div>
          </div>
          {subscriptionTier !== 'ultra' && (
            <Badge variant="warning">
              <Lock className="w-3 h-3" /> ULTRA only
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold mb-1">Equipment type</label>
            <input
              type="text"
              value={bulkType}
              onChange={(e) => setBulkType(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Name prefix</label>
            <input
              type="text"
              value={bulkNamePrefix}
              onChange={(e) => setBulkNamePrefix(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Quantity</label>
            <input
              type="number"
              min={1}
              max={20}
              value={bulkQty}
              onChange={(e) => setBulkQty(Math.max(1, Math.min(20, Number(e.target.value))))}
              className="w-full px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Location pattern</label>
            <input
              type="text"
              value={bulkLocPrefix}
              onChange={(e) => setBulkLocPrefix(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E5E9E9] text-sm"
            />
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#F5F6F4] border border-[#E5E9E9]">
          <p className="text-xs font-semibold text-[#73818A] mb-2">Preview generated equipment:</p>
          <div className="flex flex-wrap gap-2">
            {previewItems.map((p) => (
              <span
                key={p.name}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#E5E9E9] text-xs text-[#172B38]"
              >
                {p.name}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleBulkRegister}
          disabled={subscriptionTier !== 'ultra'}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            subscriptionTier === 'ultra'
              ? 'bg-[#426F87] text-white hover:bg-[#355A6E]'
              : 'bg-[#EEF2F3] text-[#73818A] cursor-not-allowed'
          }`}
        >
          Register {bulkQty} items
        </button>
      </div>
    </div>
  );
};
